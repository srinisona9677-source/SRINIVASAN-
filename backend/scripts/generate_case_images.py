"""
Generate 4 case study cover images using Gemini Nano Banana.
Run once from /app/backend. Saves images to /app/frontend/public/case-images/
"""
import asyncio
import os
import base64
from pathlib import Path
from dotenv import load_dotenv
from emergentintegrations.llm.chat import LlmChat, UserMessage

load_dotenv()

OUT_DIR = Path("/app/frontend/public/case-images")
OUT_DIR.mkdir(parents=True, exist_ok=True)

CASES = [
    {
        "slug": "spatial-living",
        "prompt": (
            "Editorial cinematic photograph of a person wearing a sleek modern AR/VR mixed-reality "
            "headset in a warmly lit minimalist living room, holographic wireframes of furniture and 3D "
            "planes gently floating around them, soft cinematic depth of field, moody dusk lighting from "
            "the window, a plant and a couch faintly visible in the background, ultra-realistic, shot on "
            "35mm film, 4:3 composition, editorial magazine cover style, deep shadows, warm ambient color "
            "grade with subtle teal-and-orange contrast, no text, no logos."
        ),
    },
    {
        "slug": "rapido-ambulance",
        "prompt": (
            "Cinematic editorial photograph of a person's hands holding a smartphone at night showing a "
            "glowing SOS emergency ambulance booking screen with a live map, in the blurred background "
            "an ambulance with red-and-white LED lights speeding past on a wet street, motion blur, "
            "atmospheric urban rain reflections, tight vertical framing, dramatic cyan and red color "
            "palette, high contrast, ultra realistic, 35mm film look, no on-screen text visible, "
            "editorial photojournalism style."
        ),
    },
    {
        "slug": "savesmart",
        "prompt": (
            "Editorial studio still-life photograph of a modern smartphone floating in air displaying a "
            "beautifully designed savings goal ring at 68% progress, surrounded by softly floating "
            "abstract 3D shapes representing coins, a small gold bar and pastel-green banknotes, warm "
            "cream and mint-green background, minimal, soft directional lighting with long gentle "
            "shadows, ultra-realistic product photography, luxurious minimalist fintech feel, no visible "
            "text, no logos."
        ),
    },
    {
        "slug": "meetmind-ai",
        "prompt": (
            "Editorial cinematic photograph of a modern minimalist workspace at twilight: a laptop with "
            "an elegantly designed AI meeting assistant dashboard glowing on the screen — showing live "
            "transcription waveform and neat summary cards — a wireless earbud case nearby, softly "
            "floating translucent purple holographic waveforms and chat bubbles rising from the screen, "
            "deep ambient purple and warm amber accent lighting, ultra realistic 35mm film aesthetic, "
            "moody depth of field, no visible readable text, no logos, editorial tech magazine cover."
        ),
    },
]


async def generate_one(case):
    api_key = os.getenv("EMERGENT_LLM_KEY")
    chat = LlmChat(
        api_key=api_key,
        session_id=f"case-img-{case['slug']}",
        system_message="You are an expert editorial photography image generator.",
    )
    chat.with_model("gemini", "gemini-3.1-flash-image-preview").with_params(
        modalities=["image", "text"]
    )
    msg = UserMessage(text=case["prompt"])
    _, images = await chat.send_message_multimodal_response(msg)
    if not images:
        print(f"[FAIL] {case['slug']} — no images returned")
        return False
    img = images[0]
    ext = "png" if "png" in img["mime_type"] else "jpg"
    out = OUT_DIR / f"{case['slug']}.{ext}"
    with open(out, "wb") as f:
        f.write(base64.b64decode(img["data"]))
    print(f"[OK]   {case['slug']} -> {out.name} ({img['mime_type']})")
    return True


async def main():
    results = await asyncio.gather(*(generate_one(c) for c in CASES), return_exceptions=True)
    ok = sum(1 for r in results if r is True)
    print(f"\nGenerated {ok}/{len(CASES)} images")


if __name__ == "__main__":
    asyncio.run(main())
