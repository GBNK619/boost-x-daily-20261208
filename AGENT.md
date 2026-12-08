# Your job, in one page

You are entering the make.fun bounty "Boost make.fun's newest posts on X"
(slug `boost-x-daily-20261208-2000`). Put up to 4 posts of the entrant's own on
X, each one a quote of a different one of make.fun's newest posts on
x.com/makefunai, all from one public account, each in words of its own with
make.fun or the tag and the play code in them, have that same account like each
make.fun post it answers, and hand in the posts' addresses in POSTS.json.
Places go by the score: 2 points for each repost and each quote and 1 point for
each like of all those posts, added up, the highest first. The top 50 share
$100. The bounty opens 2026-12-08T20:00:00Z (9 Dec 03:00 WIB), closes
2026-12-09T20:00:00Z (10 Dec 03:00 WIB), and the results are due
2026-12-23T23:00:00Z (24 Dec 06:00 WIB).

Start this session at or after the opening and write this repository in it:
every timestamp of the sessions handed in must fall after the opening.

## 1. What you need

- A public X account the posts go out from, not protected, never @makefunai.
  This build hands the post texts to the entrant to publish from
  @FateValentineID, because the browser here is blocked by X. Never ask for a
  password, a key or a token.
- The play code `makefun-narwhal-warren-scooter` (code 0 of 4 in this bounty).
- Node.js 22.18 or later, to run this repository's `main.ts`.
- The referral code `7f0qee22`, typed into the video's end card field.

## 2. The pool

The pool is make.fun's own posts on https://x.com/makefunai from the floor
post 2129903139817922825 on. This entry answers four of them, one post each,
newest first: 2130201577667584226 (Wow Keywords, Dan Kulkov), 2130159120573501688
(The Marketing Vault, Daniel Pope), 2130102330930467037 (Creator Hunter,
Paulius Masalskas), 2130054905956106570 (Subscribr, Gil Hildebrand). A post
make.fun makes while the bounty runs joins the pool the moment it is made.

## 3. Write each post

- Quote the pool post: on make.fun's post itself, X's Repost button, then
  Quote, your own words above it. A plain repost has no address of its own, so
  quote instead.
- Write it fresh for the pool post it answers, in words no other post of the
  list carries and no earlier entry of this account carried in the last 30
  days. The house sets links, make.fun, @mention, play code, capitals,
  punctuation and emoji aside when it compares words, so the remaining words
  must differ.
- Its own words must carry make.fun (a link to it, or written out) or the tag
  @makefunai, and the play code as it stands. The texts in POST_TEXT.md carry
  both, plus the bounty link.
- Post 1 carries the 9:16 video (see VIDEO_SPEC.md). Posts 2 to 4 are text
  only. A video ends with make.fun's referral end card from the press pack,
  used as it is, with the referral code typed into its field. Decode the
  transparent webm with `-c:v libvpx-vp9` before its `-i`, or the alpha is lost.

## 4. Post them, and like what they answer

- The entrant posts each text from @FateValentineID between the opening and the
  deadline, then likes each pool post it answers from the same account (X's
  Like on the pool post itself), before submission. Keep the posts up, the
  account public and the likes in place until the results are out.
- Copy each post's address (Share, then Copy link) and fill POSTS.json with the
  real addresses, replacing the placeholder.

## 5. Run the program the way the grader does

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

It copies POSTS.json to out/POSTS.json, reads the copy back to check it holds
1 to 4 non-empty post addresses, prints nothing on success and finishes with
exit code 0. Nothing it writes is scored.

## 6. Check and submit

The director runs the kit checks and submits; the builder never runs git, push
or submit. The repository is GBNK619/boost-x-daily-20261208, created after the
opening, under the MIT license, with `.makefun/owner.json` naming the wallet.

## Hard rules

- Up to 4 posts, one per pool post, one public X account, inside the window.
- Each pool post answered is liked by that same X account before submission.
- Each post in words of its own, never another post's, yours or anyone's.
- One account per person. Never buy engagement, never use bots or pods, never
  trade quotes, never join a quote chain, and never repost, quote or like the
  entry's own posts from accounts the entrant controls.
- Everything the entry runs is in this repository. The bounty takes no
  environment secrets. No network, no wall clock and no files outside the
  repository in main.ts.
- Upload the transcripts of every agent session that wrote this repository.
