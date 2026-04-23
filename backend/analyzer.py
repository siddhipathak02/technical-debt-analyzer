from pydriller import Repository
import radon.complexity as radon_cc
import os, tempfile, shutil, subprocess
os.environ["GIT_PYTHON_GIT_EXECUTABLE"] = "C:/Program Files/Git/bin/git.exe"
from datetime import datetime, timedelta
from collections import defaultdict

def clone_repo(repo_url: str) -> str:
    tmp = tempfile.mkdtemp()
    subprocess.run(["git", "clone", "--depth=50", repo_url, tmp],
                   capture_output=True, timeout=60)
    return tmp

def get_commit_history(repo_url: str):
    commits = []
    since = datetime.now() - timedelta(days=180)
    for c in Repository(repo_url, since=since).traverse_commits():
        commits.append({
            "hash": c.hash[:7],
            "date": c.committer_date.strftime("%Y-%m-%d"),
            "files": len(c.modified_files),
            "added": c.insertions,
            "deleted": c.deletions,
            "message": c.msg[:60]
        })
    return commits[-50:]

def analyze_file_complexity(filepath: str):
    try:
        with open(filepath, "r", encoding="utf-8", errors="ignore") as f:
            code = f.read()
        if not code.strip():
            return None
        blocks = radon_cc.cc_visit(code)
        if not blocks:
            return None
        avg_cc = sum(b.complexity for b in blocks) / len(blocks)
        loc = len([l for l in code.splitlines() if l.strip()])
        return {"avg_complexity": round(avg_cc, 2), "loc": loc, "functions": len(blocks)}
    except:
        return None

def calculate_churn(repo_url: str):
    churn = defaultdict(int)
    since = datetime.now() - timedelta(days=90)
    for c in Repository(repo_url, since=since).traverse_commits():
        for f in c.modified_files:
            if f.filename.endswith(".py") or f.filename.endswith(".js"):
                churn[f.filename] += (f.added_lines or 0) + (f.deleted_lines or 0)
    return dict(churn)

def score_module(avg_complexity, churn, loc):
    cc_score = min(avg_complexity / 20 * 40, 40)
    churn_score = min(churn / 500 * 30, 30)
    loc_score = min(loc / 1000 * 30, 30)
    return round(cc_score + churn_score + loc_score)

def risk_label(score):
    if score >= 65: return "high"
    if score >= 35: return "medium"
    return "low"

def run_full_analysis(repo_url: str):
    try:
        commits = get_commit_history(repo_url)
        churn_map = calculate_churn(repo_url)
        tmp_path = clone_repo(repo_url)
        modules = []
        for root, dirs, files in os.walk(tmp_path):
            dirs[:] = [d for d in dirs if d not in [".git","node_modules","__pycache__","venv"]]
            for fname in files:
                if fname.endswith((".py", ".js")):
                    fpath = os.path.join(root, fname)
                    rel = os.path.relpath(fpath, tmp_path).replace("\\", "/")
                    result = analyze_file_complexity(fpath)
                    if result:
                        churn = churn_map.get(fname, 0)
                        score = score_module(result["avg_complexity"], churn, result["loc"])
                        modules.append({
                            "name": fname.replace(".py","").replace(".js","").replace("_"," ").title(),
                            "file": rel,
                            "complexity": result["avg_complexity"],
                            "churn": churn,
                            "loc": result["loc"],
                            "functions": result["functions"],
                            "score": score,
                            "risk": risk_label(score)
                        })
        shutil.rmtree(tmp_path, ignore_errors=True)
        modules.sort(key=lambda x: x["score"], reverse=True)
        modules = modules[:20]
        overall = round(sum(m["score"] for m in modules) / max(len(modules),1)) if modules else 0
        high = [m for m in modules if m["risk"] == "high"]
        medium = [m for m in modules if m["risk"] == "medium"]
        low = [m for m in modules if m["risk"] == "low"]
        monthly = {}
        for c in commits:
            month = c["date"][:7]
            monthly[month] = monthly.get(month, 0) + c["files"]
        trend = [{"month": k, "activity": v} for k, v in sorted(monthly.items())]
        recommendations = []
        for m in high[:3]:
            recommendations.append({
                "module": m["name"], "file": m["file"],
                "issue": f"Cyclomatic complexity {m['complexity']} — split into smaller functions",
                "priority": "critical", "effort": "3–5 days"
            })
        for m in medium[:2]:
            recommendations.append({
                "module": m["name"], "file": m["file"],
                "issue": f"High churn ({m['churn']} lines changed) — add tests before refactoring",
                "priority": "high", "effort": "1–2 days"
            })
        return {
            "success": True, "repo": repo_url,
            "overall_score": overall, "total_modules": len(modules),
            "modules": modules, "high_count": len(high),
            "medium_count": len(medium), "low_count": len(low),
            "trend": trend, "commits": commits, "recommendations": recommendations
        }
    except Exception as e:
        return {"success": False, "error": str(e)}