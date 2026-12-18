"""Tag schema hi.hospital so the health-insurance domain picks up its tables.

The web UI can create a domain but cannot set tags, so this one step is a script.
Run inside the uo container:
  cd /work/unitycatalog/ai/knowledge && uv run python /lab/platforms/databricks/tag_hospital.py
"""
import os

from unitycatalog.knowledge.client import KnowledgeClient

TAG = os.environ.get("DOMAIN_TAG", "health-insurance")
c = KnowledgeClient(os.environ.get("UC_URI", "http://localhost:8080"), os.environ.get("UC_TOKEN"))
print(c.set_tag("schema", "hi.hospital", TAG))
