// Single source of truth for all four versions.
// Update here, every version reflects the change.
window.CONTENT = {
  name: "Satyam Kumar",
  role: "Head of AI · Mixar",
  location: "Bengaluru, India",

  bio: "Founding team at Mixar, an AI-native 3D editor built on Blender: I joined before it had funding and helped build it from scratch to $140K ARR. As Head of AI I architected its agents, which 5,000+ users have run for 61,000+ turns, and built the evals that measure them: blind-judged routing on production traffic took wrong destinations from 22.4% to 4.2%. I conceived Tachyon, a game engine built for agents, where 274 agents built a browser racing game and two test games in ten days, with judges that never saw the code they scored.",

  // Quick numbers strip on the homepage. Keep honest and verifiable.
  stats: [
    { k: "agent", v: "61,490 turns · 14,213 sessions · 5,380+ users · median $0.22 and 88 s per turn" },
    { k: "qa", v: "mixar-qa-harness: every Mixar app and backend commit tested through it before merge (6,300+ since Aug 2026); no pixel prediction" },
    { k: "evals", v: "routing to a wrong destination 22.4% → 4.2% on blind-judged production turns; 97.5% of 687 live turns first time" },
    { k: "agents", v: "274 agents built Tachyon Sprint and two test games in 10 days · 4 cars in 8.5 h from 4 parallel agents" },
    { k: "rl", v: "a 354-muscle body that learned to walk from nothing with RL, no motion capture (Learn to Move)" },
    { k: "on x", v: "~250K views on 31 posts about my agent and RL work · GT car article: 16K views, 132 bookmarks" }
  ],

  // Rolling highlight log of what shipped, newest first.
  shiplog: [
    { date: "2026-12", line: "Patangbazi live: rooftop kite fighting on phones, with sky and wind from your local weather." },
    { date: "2026-12", line: "retopo-pipeline: 9 high-poly cars → 200k/100k/30k game LODs, every gate passed, $46 of spot GPU time." },
    { date: "2026-11", line: "play.mixar.app/cars: 9 cars built entirely as Blender Python by agents, viewable and downloadable." },
    { date: "2026-11", line: "Open-sourced gt-car-from-scratch: a 3,809-line Blender script, every commit, prompt and judge verdict." },
    { date: "2026-11", line: "Tachyon Sprint: menu in 0.2 s (was 19.9 s), first visit 2.6–5 s (was 11–18 s)." },
    { date: "2026-11", line: "Tachyon moves onto Bevy: from building an engine to building the agent's loop from a change to a player." },
    { date: "2026-11", line: "Crash reporting + crash-safe sessions: symbolicated desktop crashes, session restore, agent 'Continue'." },
    { date: "2026-10", line: "Mixar Link for Godot and Unreal: the agent builds, playtests and exports games inside the engines." },
    { date: "2026-10", line: "Parallel scene tabs with per-tab undo: several agents at once, 10-tab stress test with zero cross-tab leaks." },
    { date: "2026-09", line: "World Compiler: prompt or photo → verified 3D scene with typed build routes and a placement judge." },
    { date: "2026-08", line: "Director: native camera direction driving Seedance 2.5 scene-to-video — clay renders steer the generated camera." },
    { date: "2026-08", line: "Gaussian-splat worlds: World Labs generation on the platform + native 3DGS rendering in the app (.spz / .ply)." },
    { date: "2026-07", line: "Classifier v2 live in prod: LLM extracts typed facts, a deterministic resolver owns routing. Shadow-validated first." },
    { date: "2026-07", line: "Agent Insights: LLM-judged analytics over every agent session — reconstructed chats, session profiles, retention." },
    { date: "2026-06", line: "In-lane verification: deterministic geometry checks → geometric gate → VLM judge, with bounded fix loops." },
    { date: "2026-05", line: "Rebuilt the Blender agent from scratch — intent classifier + specialist lanes live within a week, then hardened into prod." }
  ],

  // Projects: actual things I'm building. Status drives where they show.
  //   active    → currently in flight, shown in `ls now/` on homepage
  //   exploring → research/backlog, shown in `ls now/` on homepage
  //   shipped   → done, only on /projects/
  //   archived  → no longer maintained, only on /projects/
  // Each project links from homepage to /projects/#<slug>.
  projects: [
    {
      slug: "mixie-agent",
      title: "Mixar's production agent",
      status: "active",
      period: "May 2026 - present",
      summary: "The agent inside Mixar, which I architected and led a team of 5 to build: it routes, builds and checks its own 3D work in a live Blender session. 61,490 turns, 14,213 sessions, 5,380+ users; routing wrong destinations cut from 22.4% to 4.2%.",
      details: "Rebuilt from scratch in May 2026 and hardened into production. A 5-node supervisor loop (classify → subclassify → orchestrate ⇄ execute → aggregate) runs over one checkpointed state and drives a real Blender instance over JSON-RPC/WebSocket. Specialist lanes (modeling, environment, texturing, terrain, generation) get narrow tool surfaces; environment and texturing fan isolated build jobs out to worker lanes. The v2 classifier separates what the user asked for from what the product can do: an LLM extracts typed facts into frames, and a deterministic resolver — unit-testable, reviewable — owns routing, gates, and honest 'can't do that yet' answers. Verification is in-lane: deterministic geometry checks, a geometric gate, then a VLM judge, with bounded tool-scoped fix loops, so lanes catch floating, misplaced, or mis-scaled geometry before the user sees it.",
      stack: ["LangGraph", "Claude / GPT / Gemini (BYOK)", "Postgres checkpoints", "Redis", "WebSockets", "Langfuse", "Blender"],
      highlights: [
        "61,490 turns in 14,213 user sessions (Jul–Dec 2026, staff excluded); 21,000+ more sessions from outside assistants over MCP.",
        "Routing v2 (LLM fact extraction + deterministic resolver), scored against blind-judged gold rather than the router it replaced: on 330 production turns, wrong destination 22.4% → 4.2% and exact routing 71.5% → 93.0% before cut-over; 97.5% of 687 live turns reached a capable lane first time.",
        "Chose the gold-label judge by agreement with 73 hand labels (Gemini 92%, majority vote 82%).",
        "Agent Insights findings fixed real faults: shadow evaluation silently skipped all non-BYOK traffic (coverage 27/360 → 260/309), and trivial edits spent 65% of their cost re-planning, so they got an express lane.",
        "Median $0.22 and 88 s per turn.",
        "In-lane self-verification with tri-state verdicts and bounded fix loops — the agent critiques its own renders.",
        "Interrupt/resume user gates (build-vs-generate, engine choice) asked once per session and remembered.",
        "Token-metered billing: per-message deposit + incremental settlement from actual token usage; BYOK users never charged.",
        "Distributed WebSocket transport — any backend instance serves any session; Redis-backed cancellation with explicit reasons.",
        "Cross-session user memory: new chats know what past chats did."
      ]
    },
    {
      slug: "automated-ship-loop",
      title: "mixar-qa-harness: the backbone of automated development",
      status: "active",
      period: "Aug 2026 - present",
      summary: "Built from scratch: a harness that drives the real Mixar desktop app through its own widget tree, not pixels. Every Mixar app and backend commit goes through it before merge (6,300+ since August), and coding agents use it over MCP to build, test and ship features end to end.",
      details: "Computer-use agents look at screenshots and predict where to click: slow, costly per step, and unreliable on custom-drawn 3D interfaces. My view is that an app should be exposed to agents semantically instead, through MCP or a harness like this one. The app exports its own widget tree (every button, field and custom-drawn surface, with its operator, property and rectangle), real input events are sent to those targets through Blender's own event path, and every step is checked against scene and window state, with targeted screenshots for visual review. Agents and people drive it the same way, over MCP or a command line. It has become the base of Mixar's automated development. Every engineer's coding agent has it as a skill and runs the scenarios locally before a PR; automated PRs run them on a cloud instance. Nobody tests by hand any more: manual testing had become the team's bottleneck, and many tasks now go from request to merged PR with no human in the loop.",
      stack: ["Python", "C++ (Blender fork)", "MCP", "Event simulation", "Visual QA"],
      highlights: [
        "Every Mixar app and backend commit goes through it before merge: 6,300+ since August 2026. Each engineer's coding agent runs it as a skill locally; automated PRs run it on a cloud instance.",
        "Removed manual testing, which had become the team's bottleneck.",
        "No pixel prediction: tests and agents act on the app's own widget tree, so each action is a direct call, not a guess.",
        "77 replayable scenarios and a 392-case release catalog (156 complete): native and temporary windows, simulated OS file drops, agent turns, GPU jobs, multi-tab undo.",
        "Isolated app per run; a recorder turns real sessions into scenario drafts.",
        "Built from scratch: 137 of its 182 commits."
      ]
    },
    {
      slug: "tachyon-sprint",
      title: "Tachyon Sprint",
      status: "active",
      period: "Nov 2026 - present",
      summary: "A realistic racing game in the browser: eight-car sprints and ghost time trials. Built by agents on Tachyon and public within a week of the first commit. Live on play.mixar.app.",
      details: "Bevy and Rapier compiled to WebAssembly and drawn with WebGPU, with no install. The car was written as a 3,809-line Blender Python script by agents, round by round against fresh judges. Load and frame cost were measured per platform with telemetry and cut down until the menu appears almost at once.",
      stack: ["Rust", "Bevy", "Rapier", "WebAssembly", "WebGPU", "PostHog"],
      highlights: [
        "Menu shown in 0.15–0.19 s (was 19.9 s); first visit 2.6–5 s (was 11–18 s).",
        "Static parts 2,762 → 77; draw calls 3,339 → 2,998.",
        "Windows start dominated by shader compilation (187 of 211 s): shader programs cut from 223 to 166.",
        "Built with two test games by 274 agents in ten days: builders, critics and judges that did not write what they scored."
      ]
    },
    {
      slug: "tachyon",
      title: "Tachyon — agent-first game development",
      status: "active",
      period: "Nov 2026 - present",
      summary: "An agent-first game engine I conceived and lead: the harness that takes a game from an idea to a player on any machine, built by agents. Rust on Bevy; games compile to WebAssembly and draw with WebGPU.",
      details: "I conceived Tachyon as a game engine built for agents rather than people, and lead it. It began as a deterministic, headless Rust engine: game logic as hot-swappable WebAssembly modules, snapshot and fork of the whole world, and a JSON session an agent drives. One agent built a game unaided from a single sentence in 305 seconds. In late November it moved onto Bevy: the work is no longer a renderer but the agent's loop from a change to a player — designs written as numbered, checkable lines, judges that did not write the game scoring it, page tests in a headless browser, and release tools.",
      stack: ["Rust", "Bevy", "WebAssembly", "WebGPU", "Rapier", "wasmtime"],
      highlights: [
        "Hot-reload from edit to result in about 120 ms.",
        "An agent built a game from one sentence in 305 s and 28 tool calls.",
        "26 decision records and a running devlog kept alongside the code."
      ]
    },
    {
      slug: "cars-from-code",
      title: "Cars built by code",
      status: "active",
      period: "Nov 2026 - present",
      summary: "Agent pipelines that write a whole 3D car as one Blender Python script, judged round by round and rendered on GPU spot fleets. 9 cars live at play.mixar.app/cars.",
      details: "An orchestrator agent directs a builder model that writes a procedural Blender script; Blender renders it headless; each round is scored by silhouette overlap against concept views and by a fresh judge agent that has not seen the code. Final 4K stills and turntables render on a pool of up to 20 Daytona spot GPUs. The same loop built a race scene with a drivable 7 km track, helicopters and a playable character, and a retopology pipeline turns each high-poly car into game-ready levels of detail.",
      stack: ["Claude", "GPT (builder)", "Blender Python", "Daytona GPUs", "glTF"],
      highlights: [
        "The write-up on X, \"How Claude built a 3D GT race car in 3,809 lines of Python\": 16K views, 132 bookmarks (x.com/_satyam_ai/status/2126275676164829673).",
        "Open source: gt-car-from-scratch (3,809-line script, rebuilds the shipped car byte for byte) and race-car-from-code (1.4M-triangle car from one script).",
        "Four cars built overnight by four parallel agents, each with 18 4K stills, a turntable, .blend and .glb.",
        "retopo-pipeline: 9 cars to 200k / 100k / 30k-triangle LODs, every gate passed, $46 of spot GPU time.",
        "Cars Studio on Mixar's web platform: concepts to a judged build in about 2 hours."
      ]
    },
    {
      slug: "mixar-agent-platform",
      title: "Mixar agent platform, Aug–Nov 2026",
      status: "shipped",
      period: "Aug - Nov 2026",
      summary: "What shipped around the Blender agent after August: the World Compiler, parallel scene tabs with per-tab undo, Godot and Unreal bridges, crash-safe sessions, and MCP access for outside assistants. 140 merged PRs.",
      details: "The World Compiler turns a prompt or a photo into a verified 3D scene: a transactional world kernel, typed build routes per object (primitive, image-to-3D, terrain, scatter), placement by an LLM bpy agent and a post-placement judge, with honest partial delivery. Parallel scene tabs let several agents work at once, each with its own script lane, scoped data and undo history, hunted for crashes under AddressSanitizer. Mixar Link for Godot and Unreal lets the agent build, playtest and export games inside the engines. Desktop crashes are ingested, symbolicated and alerted on, and a session restores after a crash with the agent able to continue.",
      stack: ["Python", "C++ (Blender fork)", "LangGraph", "MCP", "Godot", "Unreal Engine"],
      highlights: [
        "Ten-tab stress test: all tabs settled with zero foreign objects and zero shared materials.",
        "Turn checkpoints and rewind, a triage fast path for small turns, an agent activity stream, BYOK provider settings.",
        "Crash symbolication including Windows PDBs, with Slack alerts and dashboard pages.",
        "52 backend, 77 app, 10 QA-harness and 1 dashboard PRs merged."
      ]
    },
    {
      slug: "patangbazi",
      title: "Patangbazi",
      status: "active",
      period: "Dec 2026 - present",
      summary: "Rooftop kite fighting on your phone, with the sky and wind taken from your live local weather. Live at play.mixar.app/patangbazi.",
      details: "A mobile web game: tilt to steer, haptics on every cut, sound made with ElevenLabs, a team board, and friend rooms.",
      stack: ["three.js", "ElevenLabs", "Open-Meteo weather"],
      highlights: [
        "Live weather drives the sky and the wind.",
        "Tilt steering and haptics on phones.",
        "Friend rooms and a team board."
      ]
    },
    {
      slug: "learn-to-move",
      title: "Learn to Move",
      status: "active",
      period: "Nov 2026 - present",
      summary: "A body with 354 muscles that learned to walk from nothing, with no motion capture: it found its own body by twitching, rolled and sat up with no reward, and now walks on its own.",
      details: "Independent RL research. A full-body musculoskeletal model (MyoSuite on MuJoCo) starts with no knowledge of itself. It discovered its structure from twitches, built a spinal reflex layer, and through babbling and goal babbling found 3,012 motor programs; rolling and sitting up appeared with no reward. On top of its own reflexes, a PPO network learned to stand, run and then walk, four days after the first entry. Every step is kept in a numbered logbook (48 entries), including what failed and why. Training moved from a laptop to GPU with MuJoCo Warp, where a two-hour fine-tune takes 8 to 12 minutes.",
      stack: ["MuJoCo", "MyoSuite", "MuJoCo Warp", "PyTorch", "PPO"],
      highlights: [
        "From the first twitch (29 Nov) to the first walk (2 Dec) in four days, with no motion capture and nobody showing it how.",
        "Now walks on its own at about 2 steps a second; earlier walkers steered (60 degrees in 2.9 s, 0 of 12 falls), crossed 2 cm bumps and took 100 N shoves.",
        "Open problems written down, not hidden: push-off, knees that stay bent, a limp.",
        "Posted daily on X: 27K views across 7 posts."
      ]
    },
    {
      slug: "agent-insights",
      title: "Agent Insights",
      status: "shipped",
      period: "Jul - Oct 2026",
      summary: "Analytics product over every agent session: turn-aware trace decoding, reconstructed chats, LLM-judged session profiles, retention analytics, and a team review workflow.",
      details: "Built in ~3 weeks on the admin dashboard. A trace-analytics core decodes raw LangGraph observability traces turn by turn into SQLite; the UI reconstructs full conversations (including interrupts and cancelled turns), narrates per-turn work stories, and lets the team triage sessions with notes, assignments, and Mattermost notifications. LLM judges score sentiment and session objectives — scale-aware of user star ratings — and re-judge automatically after model upgrades. Non-English sessions translate inline. A Pulse tab tracks retention and user sentiment; a classifier-annotation tab builds ground truth that feeds the agent's v2 classifier.",
      stack: ["Langfuse", "SQLite", "React", "FastAPI", "LLM judges (Sonnet 5 / Haiku 4.5)"],
      highlights: [
        "Turn-aware decoding of hundred-MB agent traces into a queryable store.",
        "Chat reconstruction covers interrupt exchanges, cancelled turns, and per-turn logs.",
        "Judged session profiles with trust badges and a needs-review queue; judges re-run themselves after model upgrades.",
        "Retention + sentiment analytics (Pulse), BYOK flagging, credit-wall signals.",
        "Classifier ground-truth annotation: v1 vs v2 routing compared per turn, exported for regression."
      ]
    },
    {
      slug: "director",
      title: "Director — scene-to-video",
      status: "shipped",
      period: "May - Aug 2026",
      summary: "Native camera-directing workspace in the Mixar fork: draggable timeline, camera gates, handheld texture, trajectory overlay — rendering guide videos that steer Seedance 2.5 generation.",
      details: "Grew out of the May 2026 filmmaking workspace, where I built custom Blender editor spaces in C++ (DNA/RNA/BKE, custom GPU-drawn regions: Studio, Sequences Grid, Create Shot wizard, cinematic viewport). Director is the camera layer: a Flow-style draggable, zoomable timeline with split/delete strips, camera gate controls, handheld camera texture via F-curve noise modifiers, a viewport trajectory overlay, and an Explore free-fly mode that drops cameras at the current view. The scene renders clay/EEVEE guide videos, and the backend binds them to a camera role for Seedance 2.5 — so generated video follows the 3D scene's camera exactly while the prompt owns material and light.",
      stack: ["C++", "Blender internals (DNA/RNA/BKE)", "GPU immediate-mode draw", "Seedance 2.5", "fal.ai"],
      highlights: [
        "Full native editor spaces — not add-on panels: custom regions, widgets, keymaps, and theme tokens.",
        "Camera trajectory overlay + Explore free-fly with camera placement at the current view.",
        "Handheld camera realism via F-curve noise modifiers; presets from an artist feedback round.",
        "Clay renders steer the generated camera via role-bound reference videos on Seedance 2.5.",
        "Image uploads content-sniffed, reference limits enforced against provider contracts."
      ]
    },
    {
      slug: "splat-worlds",
      title: "Gaussian-splat worlds",
      status: "shipped",
      period: "Aug 2026",
      summary: "Text prompt → explorable 3D world inside Blender: World Labs (Marble) generation wired through the platform, plus native 3DGS rendering (.spz / .ply import, render-ready cameras).",
      details: "Two halves: the backend runs World Labs (Marble) world generation as a first-class job-queue service, and the app renders the results natively — local Gaussian-splat import for .spz and 3DGS .ply, a vendored KIRI 3DGS render pipeline, upright orientation handling, and camera-driven F12/animation renders so splat scenes behave like any other Blender scene.",
      stack: ["World Labs (Marble)", "3D Gaussian splatting", "KIRI 3DGS", "C++ / Python", "Job queue"],
      highlights: [
        "World generation as a platform service with retry semantics tuned for long provider jobs.",
        "Native .spz / 3DGS .ply import into the moodboard.",
        "Render-ready splat scenes: EEVEE beauty guides, animation renders, crash-safe render handlers."
      ]
    },
    {
      slug: "video-pipeline",
      title: "3D-to-video pipeline",
      status: "shipped",
      period: "May 2026",
      summary: "Stacks IC-LoRA adapters on LTX-2 (22B distilled video diffusion) and renders Blender-driven depth + cryptomatte + first-frame style anchor. ~80s per 5s clip on a single RTX 6000.",
      details: "Geometry and camera come from a 3D scene; material and light come from the prompt. Blender produces the conditioning passes (depth, cryptomatte, first-frame anchor); the runner stacks IC-LoRA adapters on top of LTX-2 and generates per shot.",
      stack: ["LTX-2 (22B)", "IC-LoRA", "Blender", "Cryptomatte", "RTX 6000"],
      highlights: [
        "~80s per 5s clip on a single RTX 6000.",
        "Mapped which LoRA stacks help vs. degrade the 22B distilled checkpoint.",
        "Found the 128-divisible resolution constraint (compound stride: VAE × IC-LoRA reference downscale × patchifier).",
        "Identified the 121-frame single-clip coherence ceiling.",
        "Fixed attention-mask semantics that were wiping out background geometry."
      ]
    },
    {
      slug: "gpu-orchestration",
      title: "GPU orchestration layer",
      status: "shipped",
      period: "Apr 2026",
      summary: "Self-scaling GPU fleet — VMs auto-register, advertise services, and start receiving routed workloads with zero deploys. Kubernetes-lite for GPU inference.",
      details: "Routes 6 GPU services across 6–22 GB VRAM budgets with 4 priority levels. VRAM-aware dispatching on a 2s loop with 3-attempt exponential backoff (5s–120s), dead-letter queue for credit refunds, and timeout handling for stuck jobs. Real-time fleet dashboard with per-worker health, job lifecycle metrics, and live queue stats.",
      stack: ["Redis", "GPU VMs", "Service discovery", "Real-time dashboard"],
      highlights: [
        "6 GPU services routed across 6–22 GB VRAM budgets, 4 priority levels.",
        "VRAM-aware dispatching with exponential backoff (5s–120s) and DLQ for credit refunds.",
        "Pipelined 8 Redis ops per stats query; batch-loaded jobs via MGET.",
        "Hardened with duplicate-completion prevention and automatic pruning of offline workers."
      ]
    },
    {
      slug: "seam-prediction",
      title: "Seam prediction (SeamNet)",
      status: "shipped",
      period: "Mar 2026",
      summary: "GNN edge classifier for automated UV unwrapping, trained on 38k objects: 0.618 test F1 across 776 unseen meshes.",
      details: "ML model for automated UV unwrapping. SeamNet uses PyTorch Geometric's TransformerConv with learned edge projections for mesh-based seam classification. Earlier iteration (SeamGPT) framed cutting as autoregressive sequence generation; SeamNet's GNN approach now leads.",
      stack: ["PyTorch Geometric", "TransformerConv", "GNN", "Mixed precision"],
      highlights: [
        "Scaled to 38k objects over 100k steps; 0.600 val F1 / 0.618 test F1 on 776 unseen meshes.",
        "Eliminated NaN instabilities via edge-projection normalization and BCEWithLogitsLoss on raw logits.",
        "Regularization sweep across dropout, weight decay, and connectivity loss."
      ]
    },
    {
      slug: "scene-reconstruction",
      title: "Scene reconstruction pipeline",
      status: "shipped",
      period: "Feb 2026",
      summary: "Single image → full 3D scene in Blender. VGGT for geometry, SAM 3 for segmentation, SAM3D for per-object reconstruction, MoGe for monocular geometry, Claude VLM for semantic labeling.",
      details: "End-to-end pipeline that turns a single photograph into an editable Blender scene. Combines VGGT, SAM 3, SAM3D, and MoGe into a unified inference stack. Per-object mesh recovery, pose estimation, and semantic labeling via Claude VLM. Foundational layer for downstream AI tooling in the editor.",
      stack: ["VGGT", "SAM 3", "SAM3D", "MoGe", "Claude VLM", "Blender", "PyTorch3D"],
      highlights: [
        "Single image to full 3D blockout scene with per-object meshes.",
        "Pointmap sharing across MoGe + DiNO ViT-L + diffusion eliminates redundant depth compute.",
        "Hybrid camera-extrinsics ground-plane detection with EXIF-aware orientation handling.",
        "PyTorch3D coordinate conventions, voxel-based shape representation.",
        "Multi-frame segmentation handling for non-overlapping inputs."
      ]
    },
    {
      slug: "scenic-bpy",
      title: "scenic-bpy",
      status: "shipped",
      period: "Jul - Oct 2026",
      summary: "A FastAPI-style framework for building Blender scenes with bpy: typed, composable components compiled to .blend / .glb / renders.",
      details: "Personal side project. Declarative, typed scene components — the way FastAPI made web endpoints composable — compiled down to .blend files, GLB exports, or renders. Aimed at making programmatic scene construction testable and reusable instead of a pile of one-off bpy scripts.",
      stack: ["Python", "bpy", "Pydantic-style typing"],
      highlights: [
        "Typed, composable scene components with a compile step.",
        "Targets .blend, .glb, and render outputs from one description."
      ]
    },
    {
      slug: "scene-ast",
      title: "Scene-AST",
      status: "archived",
      period: "ongoing",
      summary: "Structured scene representation for better 3D context retrieval with LLMs.",
      details: "Research direction. An AST-like representation of a 3D scene that LLMs can navigate, reason about, and edit — making 3D context retrieval more reliable than ad-hoc scene dumps.",
      stack: [],
      highlights: [
        "Structured representation that survives round-tripping through an LLM.",
        "Targeted at agent workflows that need to understand and modify Blender scenes."
      ]
    },
    {
      slug: "gh-profile-updater",
      title: "gh-profile-updater",
      status: "shipped",
      period: "Feb 2026",
      summary: "Claude Code plugin that generates impact-driven GitHub profile READMEs from git activity, with automated PR creation and velocity archiving.",
      details: "Released plugin. Generates impact-driven profile READMEs from your git activity, opens a PR with the update, and archives velocity history over time. Auto-clone support means it works without a pre-existing local copy of the profile repo.",
      stack: ["Claude Code", "Plugin SDK", "Git"],
      highlights: [
        "Auto-clone support — runs without a local copy of the profile repo.",
        "Hardened plugin schema and marketplace metadata for reliable discovery and installation."
      ]
    },
    {
      slug: "procedural-textures",
      title: "Procedural texture generation",
      status: "shipped",
      period: "2025",
      summary: "Fine-tuned a VLM on a 120K procedural-texture dataset. High-quality synthesis, demoed to leading VFX studios.",
      details: "Procedural textures are node-graph programs, not images. Fine-tuned 8B-parameter VLMs (Llava_hf, MiMo-VL-7B-SFT) to translate between visual references and node graphs. LoRA for parameter-efficient adaptation; multi-scale dataset training for generalization across texture complexity.",
      stack: ["VLMs", "LoRA", "Llava_hf", "MiMo-VL-7B-SFT"],
      highlights: [
        "120K curated procedural-texture training set, multi-scale.",
        "LoRA fine-tuning on 8B-parameter VLMs for cost-efficient adaptation.",
        "Demoed to leading VFX studios."
      ]
    }
  ],

  work: [
    {
      company: "Mixar",
      role: "Head of AI",
      period: "Aug 2025 - present",
      location: "Bengaluru",
      notes: [
        "Founding team: joined before funding; Mixar grew from scratch to $140K ARR and 16,000+ users.",
        "Lead a team of 5 building an AI-first 3D editor.",
        "Designed and shipped the production Blender agent — LangGraph supervisor, specialist lanes, in-lane self-verification — now past 61,000 turns in 14,000+ user sessions.",
        "Built Agent Insights: LLM-judged analytics over every agent session, from raw traces to retention dashboards.",
        "Native C++ work on the Blender fork: filmmaking workspace, Director camera direction, Gaussian-splat rendering, parallel scene tabs with per-tab undo, crash-safe sessions.",
        "Lead Tachyon, the agent-first game harness behind Tachyon Sprint and Patangbazi on play.mixar.app.",
        "Built agent pipelines that write 3D cars, vehicles and game LODs as Blender Python, judged each round and rendered on GPU spot fleets.",
        "Built mixar-qa-harness from scratch: every Mixar app PR goes through it before merge, and coding agents use it to build, test and ship features end to end.",
        "Lead R&D on foundational models for spatial understanding: scene reconstruction, surface cutting, procedural texture generation."
      ]
    },
    {
      company: "Mixar",
      role: "Founding ML Engineer",
      period: "Jan 2025 - Aug 2025",
      location: "Gurugram",
      notes: [
        "Implemented SeamGPT from scratch: autoregressive mesh cutting + UV unwrapping.",
        "LoRA fine-tuning of 8B-parameter VLMs (Llava_hf, MiMo-VL-7B-SFT) for procedural textures.",
        "Forked Blender to embed AI agents directly inside the editor.",
        "Set the technical foundation for the Mixar copilot."
      ]
    },
    {
      company: "Leo1 (Financepeer)",
      role: "SDE-I",
      period: "May 2022 - Dec 2024",
      location: "Mumbai",
      notes: [
        "Series B ($31M) fintech for educational lending.",
        "Cut post-disbursal processing time 50% and errors 80% via LMS integration.",
        "Built the Business Rule Engine that automated loan approvals. 5× less manual work.",
        "Built a payment-unification microservice handling millions of transactions daily."
      ]
    }
  ],

  reading: [
    {
      paper: "SeamGPT: Autoregressive Mesh Cutting for UV Unwrapping",
      date: "2025-01",
      note: "Reformulates 3D mesh cutting as autoregressive sequence generation. Strategic 61,440-point sampling on vertices/edges; 1024-bin coordinate quantization turns regression into classification. yzx ordering for deterministic sequences."
    },
    {
      paper: "VLMaterial: Vision-Language Models for Material Generation",
      date: "2025-01",
      note: "VLMs adapted to node-based procedural workflows. LoRA enables efficient adaptation; multi-scale dataset training improves generalization across texture complexities."
    },
    {
      paper: "Attention Is All You Need (Vaswani et al.)",
      date: "2024-12",
      note: "Foundational re-read. Self-attention as a way to weight input parts; positional encoding preserves sequence; multi-head attention covers different representation subspaces."
    },
    {
      paper: "LoRA: Low-Rank Adaptation of Large Language Models (Hu et al.)",
      date: "2024-11",
      note: "Low-rank decomposition for parameter-efficient fine-tuning of billion-parameter models. Rank choice trades off adaptation quality vs compute. Adapters compose for multi-task."
    },
    {
      paper: "NeRF: Representing Scenes as Neural Radiance Fields (Mildenhall et al.)",
      date: "2024-11",
      note: "Implicit neural scene representation. Volume rendering through an MLP gives photorealistic novel views; positional encoding is essential for high-frequency detail."
    },
    {
      paper: "Point Cloud Transformers for 3D Understanding",
      date: "2024-12",
      note: "Cross/self-attention over unordered point sets; strategic sampling preserves geometry while staying tractable. Backbone for SeamGPT's shape encoder."
    }
  ],

  contact: {
    email: "satyam.kr1501@gmail.com",
    github: "https://github.com/satyam-fp",
    linkedin: "https://linkedin.com/in/satyamkumar29",
    x: "https://x.com/_satyam_ai",
    blog: "/blog/"
  },

  // Add posts here as you write them. Latest first.
  // Shape: { slug, title, date: "YYYY-MM-DD", summary }
  // The homepage shows the 3 most recent inline; /blog/ shows the full archive.
  posts: []
};
