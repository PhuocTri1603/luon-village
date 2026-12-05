# Canonical story — Tiệc Nhà Phú Hộ

## Setting
The fictional village Đông Phúc, in a stylized Vietnamese past. Village architecture and folklore are inspirations, not a claim of historically exact reconstruction.

Bá Hộ Lộc is the richest landlord in the village. He invites six guests to his estate on the night of the full moon. Over ten rounds of negotiations and secret decisions, he judges who amassed the largest fortune. The heir is determined by accumulated payoff only.

## Cast
- **Mèo Mun** — the player's penniless visitor, determined to change their lot.
- **Cô Thỏ** — respected cloth seller, reputation conscious.
- **Thầy Ếch** — calculating village scholar.
- **Cáo Chín** — opportunistic trader.
- **Ông Gấu** — pragmatic rice magnate.
- **Chú Trúc** — diligent keeper of debts and grudges.
- **Bá Hộ Lộc** — banquet host and narrator; does not play.

## Opening invitation
“Đêm nay, ta cho các ngươi mười cơ hội làm ăn. Muốn giữ chữ tín thì giữ. Muốn lật kèo thì cứ thử. Đến tiếng gà gáy, ai nhiều tiền nhất, người đó được thừa hưởng cơ nghiệp!”

## Tone
Witty Vietnamese conversations about promises, reputation, greed and bargaining. Never equate a character's story label with a guaranteed choice: actual bot actions are policy-dependent.

## Future chapters (not yet coded)
1. Lá thư mời
2. Mâm cỗ thử lòng
3. Nợ cũ gặp lại
4. Tiếng gà gáy sáng

## Sprint 3 implementation
Three opening beats: Mèo Mun receives the invitation, Bá Hộ Lộc explains the stakes, Cáo Chín welcomes the guest. Dialogue recalls the actual previous encounter and acknowledges the human's public promise without revealing hidden bot actions. Host comments after reveal. Full branching story mode remains Sprint 5.

## Sprint 5 rules
Reputation = kept explicit promises minus broken explicit promises; no promise is neutral. Relationship per encounter: C +1/D -1, explicit kept +1/broken -1, mutual C +1. Friendly >=3, wary <0, otherwise social; unseen separate. Ending priority: Lươn vương >=4 broken; Người giữ chữ tín >=7 C and >=5 kept and <=1 broken; Thương nhân sòng phẳng >=5 kept and <=1 broken; otherwise Kẻ đi tìm vận may. These are narrative labels only. Collection stored locally in browser; no account or cross-device sync.
