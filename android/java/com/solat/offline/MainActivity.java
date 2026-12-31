package com.solat.offline;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.hardware.Sensor;
import android.hardware.SensorEvent;
import android.hardware.SensorEventListener;
import android.hardware.SensorManager;
import android.net.Uri;
import android.os.Bundle;
import android.webkit.JavascriptInterface;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import java.util.Locale;

public class MainActivity extends Activity implements SensorEventListener {
    private WebView webView;
    private SensorManager sensorManager;
    private boolean compassOn = false;
    private boolean compassWanted = false;
    private int mode = 0; // 1 = rotation vector, 2 = akselerometer + magnet
    private long lastSent = 0;
    private float[] gravity = null;
    private float[] geomagnetic = null;
    private final float[] rotationMatrix = new float[9];

    // Jejantas untuk halaman: SolatNative.start() dan SolatNative.stop().
    public class CompassBridge {
        @JavascriptInterface
        public void start() {
            runOnUiThread(new Runnable() {
                @Override
                public void run() { startCompass(); }
            });
        }

        @JavascriptInterface
        public void stop() {
            runOnUiThread(new Runnable() {
                @Override
                public void run() { stopCompass(); }
            });
        }
    }

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        webView = new WebView(this);
        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        // Aplikasi memuat aset dari file:///android_asset sahaja.
        // Semua akses fail dan kandungan dimatikan. Aset tetap boleh dimuat.
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);
        settings.setAllowFileAccessFromFileURLs(false);
        settings.setAllowUniversalAccessFromFileURLs(false);
        webView.addJavascriptInterface(new CompassBridge(), "SolatNative");
        webView.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                Uri uri = request.getUrl();
                if ("file".equals(uri.getScheme())) {
                    return false;
                }
                // Pautan luar dibuka dalam pelayar peranti, bukan dalam WebView.
                try {
                    startActivity(new Intent(Intent.ACTION_VIEW, uri));
                } catch (ActivityNotFoundException ignored) {
                }
                return true;
            }
        });
        setContentView(webView);
        sensorManager = (SensorManager) getSystemService(SENSOR_SERVICE);
        webView.loadUrl("file:///android_asset/index.html");
    }

    private void startCompass() {
        compassWanted = true;
        if (compassOn) return;
        if (sensorManager == null) {
            sendNoSensor();
            return;
        }
        Sensor rotation = sensorManager.getDefaultSensor(Sensor.TYPE_ROTATION_VECTOR);
        Sensor accel = sensorManager.getDefaultSensor(Sensor.TYPE_ACCELEROMETER);
        Sensor mag = sensorManager.getDefaultSensor(Sensor.TYPE_MAGNETIC_FIELD);
        Sensor gyro = sensorManager.getDefaultSensor(Sensor.TYPE_GYROSCOPE);
        String info = "Sensor dikesan: putaran " + yesNo(rotation) + ", akselerometer " + yesNo(accel)
            + ", magnet " + yesNo(mag) + ", gyro " + yesNo(gyro) + ".";
        sendInfo(info);

        boolean ok;
        if (rotation != null) {
            mode = 1;
            ok = sensorManager.registerListener(this, rotation, SensorManager.SENSOR_DELAY_UI);
        } else if (accel != null && mag != null) {
            mode = 2;
            boolean a = sensorManager.registerListener(this, accel, SensorManager.SENSOR_DELAY_UI);
            boolean m = sensorManager.registerListener(this, mag, SensorManager.SENSOR_DELAY_UI);
            ok = a && m;
        } else {
            sendNoSensor();
            return;
        }
        compassOn = ok;
        if (!ok) {
            sendError("Sensor kompas tidak dapat dibuka. Cuba lagi.");
        }
    }

    private static String yesNo(Sensor s) {
        return s == null ? "tidak" : "ya";
    }

    private void stopCompass() {
        compassWanted = false;
        if (compassOn && sensorManager != null) {
            sensorManager.unregisterListener(this);
        }
        compassOn = false;
    }

    @Override
    public void onSensorChanged(SensorEvent event) {
        int type = event.sensor.getType();
        if (type == Sensor.TYPE_ROTATION_VECTOR) {
            if (mode != 1) return;
            SensorManager.getRotationMatrixFromVector(rotationMatrix, event.values);
        } else if (type == Sensor.TYPE_ACCELEROMETER) {
            gravity = event.values.clone();
            if (mode != 2) return;
            if (geomagnetic == null) return;
            if (!SensorManager.getRotationMatrix(rotationMatrix, null, gravity, geomagnetic)) return;
        } else if (type == Sensor.TYPE_MAGNETIC_FIELD) {
            geomagnetic = event.values.clone();
            if (mode != 2) return;
            if (gravity == null) return;
            if (!SensorManager.getRotationMatrix(rotationMatrix, null, gravity, geomagnetic)) return;
        } else {
            return;
        }
        long now = System.currentTimeMillis();
        if (now - lastSent < 80) return; // lebih kurang 12 kali sesaat
        lastSent = now;
        double heading = CompassMath.headingFromRotationMatrix(rotationMatrix);
        sendToPage(String.format(Locale.US,
            "if (window.solatNativeHeading) window.solatNativeHeading(%.2f)", heading));
    }

    @Override
    public void onAccuracyChanged(Sensor sensor, int accuracy) {
        // tidak perlu tindakan
    }

    private void sendInfo(String message) {
        sendToPage("if (window.solatNativeInfo) window.solatNativeInfo(" + jsString(message) + ")");
    }

    private void sendNoSensor() {
        sendToPage("if (window.solatNativeNoSensor) window.solatNativeNoSensor()");
    }

    private void sendError(String message) {
        sendToPage("if (window.solatNativeError) window.solatNativeError(" + jsString(message) + ")");
    }

    // Tukar teks kepada literal JavaScript yang selamat (petikan dan aksara khas dilarikan).
    private static String jsString(String text) {
        return "'" + text.replace("\\", "\\\\").replace("'", "\\'") + "'";
    }

    private void sendToPage(final String script) {
        if (webView == null) return;
        webView.evaluateJavascript(script, null);
    }

    @Override
    protected void onPause() {
        super.onPause();
        if (compassOn && sensorManager != null) {
            sensorManager.unregisterListener(this);
            compassOn = false;
        }
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (compassWanted) startCompass();
    }

    @Override
    public void onBackPressed() {
        if (webView != null && webView.canGoBack()) {
            webView.goBack();
        } else {
            super.onBackPressed();
        }
    }
}
