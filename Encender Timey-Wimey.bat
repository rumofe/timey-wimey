@echo off
chcp 65001 >nul
title Timey-Wimey - Guia y simulador
cd /d "%~dp0app"

echo.
echo  ============================================
echo    TIMEY-WIMEY - Guia y simulador
echo  ============================================
echo.

rem --- Instala dependencias solo la primera vez ---
if not exist "node_modules" (
    echo  Primera vez: instalando dependencias, espera un momento...
    echo.
    call npm install
    echo.
)

echo  Arrancando el servidor...
echo.
echo  En este PC:     http://localhost:5173/timey-wimey/
echo  En el movil:    mira la linea "Network:" de abajo y anade
echo                  /timey-wimey/ al final
echo                  (algo como http://192.168.x.x:5173/timey-wimey/)
echo.
echo  Para apagarlo: cierra esta ventana o pulsa Ctrl+C.
echo  ============================================
echo.

rem --- --host expone la app en la red local (movil) y --open abre el navegador ---
call npm run dev -- --host --open

pause
