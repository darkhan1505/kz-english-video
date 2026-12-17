"""
Озвучка урока синтезом речи (бесплатные нейроголоса Microsoft Edge, есть казахский).

Запуск из папки проекта:
    pip install edge-tts mutagen
    python tools/make_voice.py lesson01

Что делает:
  читает  src/lessons/lesson01.voice.json  (текст озвучки)
  пишет   public/voice/lesson01/*.mp3      (аудио по фразам)
  пишет   src/lessons/lesson01.audio.json  (список файлов и их длительность)
После этого видео само подстроит длину сцен под голос.

Голос записали сами? Положите свои mp3 вместо сгенерированных с теми же именами
и запустите с флагом --only-durations: скрипт только пересчитает длительность.
"""

import asyncio
import json
import sys
from pathlib import Path

VOICES = {
    # (голос, скорость, высота тона)
    "kk": ("kk-KZ-AigulNeural", "-5%", "+0Hz"),  # казахский, женский (мужской: kk-KZ-DauletNeural)
    "en": ("en-US-JennyNeural", "-15%", "+0Hz"),  # английский, женский, чуть медленнее (Эмма, числа)
    "en2": ("en-US-BrianNeural", "-10%", "+8Hz"),  # Айдос: мальчик 8-10 лет
    "en3": ("en-US-ChristopherNeural", "-15%", "+0Hz"),  # английский, мужской (продавец)
    "en4": ("en-GB-RyanNeural", "-15%", "+0Hz"),  # британский, мужской (турист Том)
    "en5": ("en-US-MichelleNeural", "-15%", "+0Hz"),  # английский, женский (мама Сауле)
}

ROOT = Path(__file__).resolve().parent.parent


def duration(path: Path) -> float:
    from mutagen.mp3 import MP3

    return round(MP3(path).info.length, 3)


async def synth(text: str, lang: str, out: Path) -> None:
    import edge_tts

    voice, rate, pitch = VOICES[lang]
    await edge_tts.Communicate(text, voice, rate=rate, pitch=pitch).save(str(out))


async def main(lesson: str, only_durations: bool) -> None:
    src = json.loads((ROOT / "src" / "lessons" / f"{lesson}.voice.json").read_text("utf-8"))
    out_dir = ROOT / "public" / "voice" / lesson
    out_dir.mkdir(parents=True, exist_ok=True)

    result = []
    for si, scene in enumerate(src["scenes"], start=1):
        entry = {}
        for part in ("narration", "extra"):
            clips = []
            for ci, (lang, text) in enumerate(scene.get(part, []), start=1):
                name = f"s{si:02d}_{part[0]}{ci:02d}.mp3"
                path = out_dir / name
                if not only_durations:
                    print(f"  {name}  [{lang}]  {text}")
                    await synth(text, lang, path)
                clips.append({"file": f"voice/{lesson}/{name}", "lang": lang, "seconds": duration(path)})
            entry[part] = clips
        result.append(entry)

    out_json = ROOT / "src" / "lessons" / f"{lesson}.audio.json"
    out_json.write_text(json.dumps(result, ensure_ascii=False, indent=2), "utf-8")
    print(f"Готово: {out_json}")


if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Пример: python tools/make_voice.py lesson01")
        sys.exit(1)
    asyncio.run(main(sys.argv[1], "--only-durations" in sys.argv))
