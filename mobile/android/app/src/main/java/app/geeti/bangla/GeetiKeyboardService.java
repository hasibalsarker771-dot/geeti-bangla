package app.geeti.bangla;

import android.annotation.SuppressLint;
import android.content.Context;
import android.content.res.Configuration;
import android.graphics.Color;
import android.inputmethodservice.InputMethodService;
import android.os.Handler;
import android.os.Looper;
import android.text.InputType;
import android.util.TypedValue;
import android.view.HapticFeedbackConstants;
import android.view.KeyEvent;
import android.view.View;
import android.view.ViewGroup;
import android.view.WindowInsets;
import android.view.inputmethod.EditorInfo;
import android.view.inputmethod.InputConnection;
import android.view.inputmethod.InputMethodManager;
import android.webkit.JavascriptInterface;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.widget.FrameLayout;

/**
 * The গীতি AI keyboard. The keys and the word suggestions are the page assets/public/ime.html.
 * That page is packed in the app and network access is switched off, so typed text cannot leave the phone.
 */
public class GeetiKeyboardService extends InputMethodService {

    private final Handler main = new Handler(Looper.getMainLooper());
    private WebView web;

    @SuppressLint({ "SetJavaScriptEnabled", "AddJavascriptInterface" })
    @Override
    public View onCreateInputView() {
        if (web != null) web.destroy();
        web = new WebView(this);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setBlockNetworkLoads(true);
        s.setAllowFileAccess(true);
        s.setTextZoom(100);
        web.setBackgroundColor(Color.TRANSPARENT);
        web.setVerticalScrollBarEnabled(false);
        web.setHapticFeedbackEnabled(true);
        web.addJavascriptInterface(new Bridge(), "Keys");
        web.loadUrl("file:///android_asset/public/ime.html");
        boolean wide = getResources().getConfiguration().orientation == Configuration.ORIENTATION_LANDSCAPE;
        int h = (int) TypedValue.applyDimension(TypedValue.COMPLEX_UNIT_DIP, wide ? 210 : 290, getResources().getDisplayMetrics());
        FrameLayout box = new FrameLayout(this);
        box.addView(web, new FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, h));
        // newer Android draws keyboards behind the navigation bar
        box.setOnApplyWindowInsetsListener((v, i) -> {
            int b = android.os.Build.VERSION.SDK_INT >= 30 ? i.getInsets(WindowInsets.Type.navigationBars()).bottom : i.getSystemWindowInsetBottom();
            v.setPadding(0, 0, 0, b);
            return i;
        });
        return box;
    }

    @Override
    public boolean onEvaluateFullscreenMode() {
        return false;
    }

    @Override
    public void onStartInputView(EditorInfo info, boolean restarting) {
        super.onStartInputView(info, restarting);
        int c = info.inputType & InputType.TYPE_MASK_CLASS, v = info.inputType & InputType.TYPE_MASK_VARIATION;
        boolean secret = c == InputType.TYPE_CLASS_TEXT && (v == InputType.TYPE_TEXT_VARIATION_PASSWORD || v == InputType.TYPE_TEXT_VARIATION_VISIBLE_PASSWORD || v == InputType.TYPE_TEXT_VARIATION_WEB_PASSWORD);
        boolean plain = secret || c == InputType.TYPE_CLASS_NUMBER || c == InputType.TYPE_CLASS_PHONE || (c == InputType.TYPE_CLASS_TEXT && (v == InputType.TYPE_TEXT_VARIATION_URI || v == InputType.TYPE_TEXT_VARIATION_EMAIL_ADDRESS || v == InputType.TYPE_TEXT_VARIATION_WEB_EMAIL_ADDRESS));
        js("start(" + plain + "," + (c == InputType.TYPE_CLASS_NUMBER || c == InputType.TYPE_CLASS_PHONE) + ")");
    }

    @Override
    public void onDestroy() {
        if (web != null) web.destroy();
        web = null;
        super.onDestroy();
    }

    private void js(String code) {
        if (web != null) web.evaluateJavascript("window.start&&" + code, null);
    }

    private class Bridge {

        private void with(java.util.function.Consumer<InputConnection> f) {
            main.post(() -> {
                InputConnection c = getCurrentInputConnection();
                if (c != null) f.accept(c);
            });
        }

        /** Text shown underlined while a word is being typed. */
        @JavascriptInterface
        public void compose(String t) {
            with(c -> c.setComposingText(t, 1));
        }

        @JavascriptInterface
        public void commit(String t) {
            with(c -> c.commitText(t, 1));
        }

        @JavascriptInterface
        public void back() {
            with(c -> {
                CharSequence sel = c.getSelectedText(0);
                if (sel != null && sel.length() > 0) c.commitText("", 1);
                else sendDownUpKeyEvents(KeyEvent.KEYCODE_DEL);
            });
        }

        @JavascriptInterface
        public void enter() {
            with(c -> {
                if (!sendDefaultEditorAction(true)) c.commitText("\n", 1);
            });
        }

        @JavascriptInterface
        public void next() {
            main.post(() -> {
                if (android.os.Build.VERSION.SDK_INT >= 28 && shouldOfferSwitchingToNextInputMethod()) switchToNextInputMethod(false);
                else ((InputMethodManager) getSystemService(Context.INPUT_METHOD_SERVICE)).showInputMethodPicker();
            });
        }

        @JavascriptInterface
        public void tap() {
            main.post(() -> {
                if (web != null) web.performHapticFeedback(HapticFeedbackConstants.KEYBOARD_TAP);
            });
        }

        /** The word just before the cursor, for next-word suggestions. */
        @JavascriptInterface
        public String before() {
            InputConnection c = getCurrentInputConnection();
            CharSequence t = c == null ? null : c.getTextBeforeCursor(40, 0);
            return t == null ? "" : t.toString();
        }
    }
}
