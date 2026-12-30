import random, json, sys

def neighbors(r, c, H, W):
    for dr in (-1, 0, 1):
        for dc in (-1, 0, 1):
            if dr == 0 and dc == 0:
                continue
            nr, nc = r + dr, c + dc
            if 0 <= nr < H and 0 <= nc < W:
                yield (nr, nc)

class Timeout(Exception):
    pass

def attempt(W, H, spangram, words, budget):
    order = [spangram] + sorted(words, key=len, reverse=True)
    grid = [[None] * W for _ in range(H)]
    paths = {}
    counter = [0]

    def place(i):
        if i == len(order):
            return True
        w = order[i]
        starts = [(r, c) for r in range(H) for c in range(W) if grid[r][c] is None]
        random.shuffle(starts)
        for s in starts:
            if dfs(w, 0, [s], i):
                return True
        return False

    def dfs(w, idx, path, i):
        counter[0] += 1
        if counter[0] > budget:
            raise Timeout
        r, c = path[-1]
        if grid[r][c] is not None:
            return False
        grid[r][c] = w[idx]
        if idx == len(w) - 1:
            ok = True
            if i == 0:
                cols = {cc for _, cc in path}
                ok = (0 in cols) and (W - 1 in cols)
            if ok:
                paths[w] = list(path)
                if place(i + 1):
                    return True
                del paths[w]
            grid[r][c] = None
            return False
        nbrs = [n for n in neighbors(r, c, H, W)
                if grid[n[0]][n[1]] is None and n not in path]
        random.shuffle(nbrs)
        for n in nbrs:
            if dfs(w, idx + 1, path + [n], i):
                return True
        grid[r][c] = None
        return False

    if place(0):
        return grid, paths
    return None

def build(W, H, spangram, words, restarts=400, budget=120000):
    total = sum(len(w) for w in words) + len(spangram)
    if total != W * H:
        raise SystemExit("letter total %d != grid %d" % (total, W * H))
    for _ in range(restarts):
        try:
            res = attempt(W, H, spangram, words, budget)
        except Timeout:
            continue
        if res:
            return res
    return None

def emit(name, W, H, theme, spangram, words):
    out = build(W, H, spangram, words)
    if not out:
        print("FAILED", name)
        return
    grid, paths = out
    data = {
        "theme": theme,
        "cols": W, "rows": H,
        "spangram": spangram,
        "grid": ["".join(row) for row in grid],
        "paths": {w: [[r, c] for r, c in p] for w, p in paths.items()},
        "words": words,
    }
    fn = "C:/Users/uvadr/AppData/Local/Temp/claude/s/076996209065/scratchpad/gen/%s.json" % name
    with open(fn, "w") as f:
        json.dump(data, f, indent=1)
    print("OK", name)
    for row in grid:
        print("  " + " ".join(row))

random.seed()

emit("loose_ends", 6, 9,
     "The case for Samara",
     "UNDENIABLE",
     ["UNSTOPPABLE", "BRILLIANT", "MAGNETIC", "FEARLESS", "GENEROUS"])

emit("question", 6, 9,
     "The only question that matters",
     "WILLYOUBEMYGIRLFRIEND",
     ["TOGETHER", "FOREVER", "SAMARA", "PLEASE", "ALWAYS"])
