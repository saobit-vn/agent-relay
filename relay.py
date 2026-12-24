"""Independent table-based judge. Python 3, standard library only."""
import hashlib
import json
import pathlib
import re
import sys

W, R, C, V, D, S = "WAIT_APPROVAL", "READY", "CHECK_PROVIDER", "VERIFY", "COMPLETE", "STOP"
transitions = {
    W: {"approve": R, "change": W},
    R: {"approve": R, "change": W, "submit": C},
    C: {"approve": C, "lost": C, "receipt": V},
    V: {"approve": V, "lost": V, "receipt": V, "verify": D},
    D: {"approve": D, "lost": D, "receipt": D, "verify": D},
    S: {}
}

def judge(raw):
    assert_size = 0 < len(raw) <= 32768
    if not assert_size:
        raise ValueError()
    rows = raw.decode("ascii").replace("\r\n", "\n").removesuffix("\n").split("\n")
    if len(rows) > 128:
        raise ValueError()
    seen, ids, results = set(), set(), []
    for line in rows:
        if len(line) > 512 or not re.fullmatch(r'\[1,[1-9][0-9]{0,5},\["[a-z]+"(?:,"[a-z]+"){0,23}\],"[A-Z_]+"\]', line):
            raise ValueError()
        _, case, events, expected = json.loads(line)
        if case in ids or tuple(events) in seen or expected not in transitions:
            raise ValueError()
        seen.add(tuple(events))
        ids.add(case)
        state = W
        for event in events:
            if event not in ("approve","change","submit","lost","receipt","verify","revoke"):
                raise ValueError()
            state = transitions[state].get(event, S)
        results.append([case, state, state == expected])
    return dict(version=1,digest=hashlib.sha256(("\n".join(rows)+"\n").encode()).hexdigest(),results=results)

if __name__ == "__main__":
    try:
        p = pathlib.Path(sys.argv[1])
        if len(sys.argv)!=2 or p.is_symlink() or not p.is_file() or p.stat().st_size>32768:
            raise ValueError()
        result=judge(p.read_bytes())
        print(json.dumps(result,separators=(",",":")))
        sys.exit(0 if all(row[2] for row in result["results"]) else 1)
    except (ValueError, IndexError, OSError):
        print("Invalid pack or path",file=sys.stderr)
        sys.exit(2)
