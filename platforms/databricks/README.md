# Databricks: Unity Ontology OSS (local)

Container `uo` built from `Dockerfile`; the repo lives in docker volume `uo-src` (fast Linux FS, survives restarts).

```bash
docker build -t angelbricks/uo platforms/databricks
docker run -d --name uo -v uo-src:/work -p 8080:18080 -p 8081:18081 -p 5173:15173 angelbricks/uo
docker exec uo git clone --branch ontology --depth 1 https://github.com/unitycatalog/unitycatalog /work/unitycatalog
docker exec uo bash -lc 'cd /work/unitycatalog/examples/knowledge-demo && ./run_demo.sh up' # first build ~10 min
docker exec uo forward.sh
```
Windows: server http://localhost:8080, UI http://localhost:5173.
