#!/usr/bin/env python3
"""Analyze cyberguardNRC assessment exports.

Usage: python3 analytics/analyze_assessments.py path/to/assessments.csv
The script is intentionally defensive: it reports descriptive summaries even with a small pilot sample.
"""
from __future__ import annotations
import sys
from pathlib import Path
import pandas as pd
from scipy import stats


def paired_report(frame: pd.DataFrame, left: str, right: str) -> dict:
    pivot = frame.pivot_table(index="participant_code", columns="assessment_type", values="percentage", aggfunc="first").dropna(subset=[left, right])
    if len(pivot) < 2:
        return {"pairs": len(pivot), "status": "insufficient paired rows"}
    before, after = pivot[left], pivot[right]
    diff = after - before
    shapiro_p = float(stats.shapiro(diff).pvalue) if len(diff) >= 3 else None
    if shapiro_p is not None and shapiro_p >= 0.05:
        test = stats.ttest_rel(after, before)
        effect = float(diff.mean() / diff.std(ddof=1)) if diff.std(ddof=1) else 0.0
        return {"pairs": len(pivot), "mean_before": round(float(before.mean()), 2), "mean_after": round(float(after.mean()), 2), "change": round(float(diff.mean()), 2), "normality_p": round(shapiro_p, 4), "test": "paired_t", "p_value": round(float(test.pvalue), 4), "effect_cohens_d": round(effect, 3)}
    test = stats.wilcoxon(after, before, zero_method="wilcox", alternative="two-sided")
    return {"pairs": len(pivot), "median_before": round(float(before.median()), 2), "median_after": round(float(after.median()), 2), "change_median": round(float(diff.median()), 2), "normality_p": None if shapiro_p is None else round(shapiro_p, 4), "test": "wilcoxon", "p_value": round(float(test.pvalue), 4)}


def main() -> None:
    path = Path(sys.argv[1]) if len(sys.argv) > 1 else Path("assessments.csv")
    if not path.exists():
        raise SystemExit(f"CSV not found: {path}")
    frame = pd.read_csv(path)
    required = {"participant_code", "assessment_type", "percentage"}
    missing = required - set(frame.columns)
    if missing:
        raise SystemExit(f"Missing columns: {', '.join(sorted(missing))}")
    print("cyberguardNRC assessment analysis")
    print("Rows:", len(frame), "Participants:", frame["participant_code"].nunique())
    print("\nBy stage:")
    print(frame.groupby("assessment_type")["percentage"].agg(["count", "mean", "median", "std"]).round(2).to_string())
    print("\nPre → post:", paired_report(frame, "PRE", "POST"))
    print("Post → retention:", paired_report(frame, "POST", "RETENTION"))


if __name__ == "__main__":
    main()
