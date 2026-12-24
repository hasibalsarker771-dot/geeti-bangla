package app.geeti.bangla;

import android.content.Context;
import android.content.Intent;
import android.provider.Settings;
import android.view.inputmethod.InputMethodManager;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

/** Opens the two Android screens a person needs to start using the keyboard. */
@CapacitorPlugin(name = "GeetiKeyboard")
public class GeetiKeyboardPlugin extends Plugin {

    @PluginMethod
    public void enable(PluginCall call) {
        getActivity().startActivity(new Intent(Settings.ACTION_INPUT_METHOD_SETTINGS));
        call.resolve();
    }

    @PluginMethod
    public void pick(PluginCall call) {
        InputMethodManager m = (InputMethodManager) getContext().getSystemService(Context.INPUT_METHOD_SERVICE);
        getActivity().runOnUiThread(m::showInputMethodPicker);
        call.resolve();
    }
}
