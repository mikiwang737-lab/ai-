@echo off
echo 正在创建必要的目录结构...
mkdir css
mkdir js

echo 正在部署文件...
echo 完成！

echo 启动本地服务器...
echo 请选择启动方式:
echo 1. 使用Python启动
echo 2. 使用Node.js启动
echo 3. 直接打开index.html

set /p choice=请输入选项(1-3):

if "%choice%"=="1" (
    python -m http.server
) else if "%choice%"=="2" (
    npx http-server
) else if "%choice%"=="3" (
    start index.html
) else (
    echo 无效选项，请手动启动服务器
)