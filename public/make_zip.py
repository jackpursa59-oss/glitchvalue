import os, zipfile
out = "/app/applet/public/glitch-values-full-package.zip"
roots = ["package.json","package-lock.json","tsconfig.json","vite.config.ts","index.html","server.ts","README-HOSTING.md","src","data","public"]
skip = {"node_modules","dist",".git"}
with zipfile.ZipFile(out, "w", zipfile.ZIP_DEFLATED) as zf:
  for r in roots:
    if not os.path.exists(r): continue
    if os.path.isfile(r): zf.write(r)
    else:
      for dp, dn, fn in os.walk(r):
        dn[:] = [d for d in dn if d not in skip]
        for f in fn:
          if f.endswith(".zip"): continue
          zf.write(os.path.join(dp, f))
