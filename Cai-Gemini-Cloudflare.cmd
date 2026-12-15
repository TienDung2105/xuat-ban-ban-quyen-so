@echo off
setlocal
cd /d "%~dp0backend" || exit /b 1
set "runtime=%USERPROFILE%\.cache\codex-runtimes\codex-primary-runtime\dependencies\node"
set "PATH=%runtime%\bin;%PATH%"
set "WRANGLER_HIDE_BANNER=true"
set "WRANGLER_SEND_METRICS=false"
set "pnpm=%runtime%\node_modules\pnpm\bin\pnpm.cjs"
if not exist "%pnpm%" goto failed
if /i "%~1"=="--check" (
  call :runWorker deploy --dry-run --outdir .wrangler/check
  exit /b
)
echo Deploy xuat-ban-copyright-assistant to your Cloudflare account.
echo Check Gemini terms before enabling public access.
echo https://ai.google.dev/gemini-api/terms
echo Do not enter your Gemini key until the final secret prompt.
choice /C YN /M "Continue"
if errorlevel 2 exit /b 0
call :runWorker login || goto failed
call :runWorker deploy || goto failed
echo Save the public https://...workers.dev address shown above.
echo Enter your Gemini key only at the secret prompt below.
call :runWorker secret put GEMINI_API_KEY || goto failed
echo Ready. Share only the public workers.dev address, never your key.
pause
exit /b 0
:runWorker
"%runtime%\bin\node.exe" "%pnpm%" dlx wrangler@4.173.1 %*
exit /b %errorlevel%
:failed
echo Setup incomplete. Check the error above. Never share your key.
pause
exit /b 1
