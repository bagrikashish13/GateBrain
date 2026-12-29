# Syntax-directed definitions: S-attributed vs L-attributed

## TL;DR
- **Synthesized ($\uparrow$):** computed from **children** (and the node itself) — flows **children $\to$ parent**.
- **Inherited ($\downarrow / \to$):** computed from **parent** or **siblings** — flows **parent / sibling $\to$ child**.
- **S-attributed $\subset$ L-attributed:** S-attributed allows only synthesized attributes (works bottom-up in LR); L-attributed also allows inherited attributes from the **parent** or **left** siblings only (works in one left-to-right pass).

## Core idea
- **S-attributed:** every rule computes $A.\text{attr}$ (LHS) using only attributes of its RHS children. Can always be evaluated on an LR parser's value stack during reduction.
- **L-attributed:** for $A \to X_1 X_2 \dots X_n$, any $X_j$'s inherited attribute may use only $A$'s inherited attributes and attributes of $X_1 \dots X_{j-1}$ (**left** siblings).
- **Neither:** any inherited attribute depending on a **right** sibling (e.g. $B.in = C.val$ in $A \to BC$).

## Where I got confused → what made it click
- **Picked (D) on `series-mix-01` Q8 in 38s:** *"A synthesized attribute of a node is computed from the attributes of its parent."* Confused the arrow direction under speed: **synthesized = child $\to$ parent ($\uparrow$)**, never parent $\to$ child (that's inherited).

## GATE traps
- **S-attributed $\implies$ L-attributed**, never the reverse.
- **Right sibling dependency:** $B.in = C.val$ in $A \to BC$ breaks L-attributed immediately — check the RHS order left-to-right.
- **MSQ speed trap:** read the last word (*"parent"* vs *"children"*, *"right"* vs *"left"*) before ticking.

## Example
From `series-mix-01` Q8:
- **(A) True:** Every S-attributed SDD is L-attributed.
- **(B) False:** In L-attributed, an inherited attribute cannot depend on a **right** sibling.
- **(C) True:** S-attributed SDDs evaluate during bottom-up (LR) parsing.
- **(D) False:** Synthesized comes from **children**, not the parent.
