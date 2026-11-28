#!/usr/bin/env python3
"""Daily check: ask ClinicalTrials.gov for the current status of every tracked study,
compare with the last saved status, and append any change to trial_status.json."""
import json, re, datetime, urllib.request, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
LABEL = {"RECRUITING": "Recruiting", "ACTIVE_NOT_RECRUITING": "Active, not recruiting", "COMPLETED": "Completed",
         "NOT_YET_RECRUITING": "Not yet recruiting", "TERMINATED": "Terminated", "WITHDRAWN": "Withdrawn",
         "SUSPENDED": "Suspended", "ENROLLING_BY_INVITATION": "Enrolling by invitation", "UNKNOWN": "Unknown status"}

def tracked():
    text = (ROOT / "data.js").read_text(encoding="utf-8")
    data = json.loads(text[text.index("{"): text.rindex("}") + 1])
    return {t["nct_id"]: t for t in data["trials"] if re.fullmatch(r"NCT\d+", t["nct_id"])}

def fetch(ids):
    out = {}
    for i in range(0, len(ids), 25):
        url = ("https://clinicaltrials.gov/api/v2/studies?pageSize=50&fields=NCTId,OverallStatus,LastUpdatePostDate"
               "&filter.ids=" + ",".join(ids[i:i + 25]))
        req = urllib.request.Request(url, headers={"User-Agent": "outbound-tracker (github.com/EmmaZhao422/outbound)"})
        with urllib.request.urlopen(req, timeout=60) as r:
            for s in json.load(r).get("studies", []):
                p = s["protocolSection"]
                out[p["identificationModule"]["nctId"]] = {
                    "status": LABEL.get(p["statusModule"]["overallStatus"], p["statusModule"]["overallStatus"]),
                    "last_update": p["statusModule"].get("lastUpdatePostDateStruct", {}).get("date")}
    return out

def main():
    trials = tracked()
    path = ROOT / "trial_status.json"
    state = json.loads(path.read_text()) if path.exists() else {"statuses": {}, "changes": []}
    if not state["statuses"]:  # first run: baseline is the status recorded in data.js
        state["statuses"] = {k: {"status": v["status"], "last_update": None} for k, v in trials.items()}
    now = fetch(sorted(trials))
    today = datetime.date.today().isoformat()
    for nct, cur in now.items():
        old = state["statuses"].get(nct, {})
        if old.get("status") and old["status"].lower() != cur["status"].lower():
            state["changes"].append({"detected": today, "nct_id": nct, "asset": trials[nct]["asset"],
                                     "sponsor": trials[nct]["sponsor"], "from": old["status"], "to": cur["status"],
                                     "registry_updated": cur["last_update"]})
        state["statuses"][nct] = cur
    state["checked"] = today
    state["studies_checked"] = len(now)
    path.write_text(json.dumps(state, indent=1, ensure_ascii=False) + "\n")
    print(f"checked {len(now)} studies; {len(state['changes'])} changes on record")

if __name__ == "__main__":
    main()
