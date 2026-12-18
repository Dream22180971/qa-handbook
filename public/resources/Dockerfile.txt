# 测试环境 Dockerfile 示例
# 用法：docker build -t qa-test-env -f Dockerfile .
#       docker run --rm -v "$(pwd)":/app qa-test-env
FROM python:3.12-slim

WORKDIR /app

# 安装测试常用依赖（版本请按项目需要调整或改为读取 requirements.txt）
RUN pip install --no-cache-dir pytest==8.3.4 requests==2.32.3

COPY . .

CMD ["pytest", "-q"]
