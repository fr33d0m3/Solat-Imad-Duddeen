package com.solat.offline;

// Pengiraan hala kompas daripada matriks putaran peranti (SensorManager.getRotationMatrixFromVector).
// Matriks row-major 3x3: peranti -> dunia (x timur, y utara, z atas).
// Telefon rata: guna bahagian atas telefon (paksi Y). Telefon tegak (lebih kurang 45 darjah ke atas): guna belakang telefon (-Z, kamera).
// Hasil: darjah dari utara magnet, 0 hingga 360, searah jam.
public final class CompassMath {
    private CompassMath() {}

    public static double headingFromRotationMatrix(float[] r) {
        double east, north;
        if (Math.abs(r[7]) <= 0.7) {
            east = r[1];
            north = r[4];
        } else {
            east = -r[2];
            north = -r[5];
        }
        double deg = Math.toDegrees(Math.atan2(east, north));
        return ((deg % 360) + 360) % 360;
    }
}
