# Unity Ontology OSS (unitycatalog branch `ontology`) build/run environment.
# Prereqs from examples/knowledge-demo/README.md: JDK, Rust+cargo, Bun, uv, buf (+ Node for the web app).
FROM ubuntu:24.04
ENV DEBIAN_FRONTEND=noninteractive TZ=Asia/Kathmandu
RUN apt-get update && apt-get install -y --no-install-recommends \
      openjdk-17-jdk-headless git curl ca-certificates unzip build-essential pkg-config libssl-dev \
      socat python3 tzdata \
 && curl -fsSL https://deb.nodesource.com/setup_22.x | bash - \
 && apt-get install -y nodejs && rm -rf /var/lib/apt/lists/*
RUN npm install -g @bufbuild/buf
ENV PATH=/root/.cargo/bin:/root/.bun/bin:/root/.local/bin:$PATH
RUN curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh -s -- -y --profile minimal \
 && curl -fsSL https://bun.sh/install | bash \
 && curl -LsSf https://astral.sh/uv/install.sh | sh
WORKDIR /work
# The demo binds 127.0.0.1 inside the container; forward 0.0.0.0:1xxxx -> 127.0.0.1:xxxx so Windows can reach it.
COPY forward.sh /usr/local/bin/forward.sh
RUN chmod +x /usr/local/bin/forward.sh
CMD ["sleep", "infinity"]
