# Paging Address Translation

## TL;DR
- $\text{Physical Address} = (\text{Frame Number} \times \text{Page Size}) + \text{Offset}$ (never stop at just the frame number).
- When the offset isn't a multiple of $4$ bits (e.g., $1\text{ KB} = 10\text{ bits}$, $8\text{ KB} = 13\text{ bits}$), slice only the **one border hex digit** in binary — both when splitting **and** when reassembling back into hex.

## Core idea
- **Forward translation:** Split the logical address into `[VPN | Offset]`, look up `PFN = PageTable[VPN]`, then compute:
  $$\text{PA} = (\text{PFN} \times \text{Page Size}) + \text{Offset}$$
- **Same-page shift shortcut:** Two addresses in the same virtual page share the same physical frame, so moving in logical memory shifts physical memory by the exact same delta:
  $$\text{New PA} = \text{Old PA} + (\text{New LA} - \text{Old LA})$$

## Where I got confused → what made it click
- **Stopping at the frame number (`0x31` = `49`):** `49` is only the frame index; multiplying by `page_size` reaches the start of that frame in RAM, and adding `offset` locates the byte inside it.
- **Non-nibble hex split (`0x2D4C` with `10`-bit offset):** Grab full $4$-bit hex digits from the right (`4C` = $8$ bits), then expand **only** the next digit (`D = 1101`) to slice off the remaining $2$ offset bits (`11 | 01`), giving $\text{VPN} = \text{0010\,11} = \text{0x0B}$ and $\text{Offset} = \text{0x14C} = 332$.

## GATE traps
- **Reassembly trap (`0x57` + `13`-bit offset $\neq$ `0x573A8`):** With $8\text{ KB}$ ($13$-bit offset), the $13$th offset bit shares the middle hex digit with the lowest bit of the $7$-bit VPN. Pack the bits `[1010111 | 1 | 3A8]` = `1010 1111 3A8` = `0xAF3A8` before writing hex.
- **Reverse translation paste trap (`0x1A3` + `14`-bit offset $\neq$ `0x1A3B8C`):** Never paste a $10$-bit VPN straight before the lower $12$-bit hex offset (`B8C`), or you drop the $2$ upper offset bits (`00` from the border hex digit `4`) and get a $22$-bit address. Glue those $2$ bits onto the right of VPN (`0x1A3` $\times 4 + 0 = \text{0x68C}$) $\to$ `0x68CB8C`. Always verify total hex digits match the address width ($20$ bits $= 5$ hex digits; $24$ bits $= 6$).
- **Word-addressable trap:** Convert page size into **words** first ($\text{words/page} = \text{page size} / \text{word size}$) before taking $\log_2$ for offset bits.
