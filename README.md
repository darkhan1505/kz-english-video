# Видеоуроки SpeakQaz: английский на казахском (Remotion)

Уроки собираются кодом: каждый урок - файл с описанием сцен, внешний вид общий для всех уроков.
Стиль как на сайте SpeakQaz: мальчик Айдос в коричневой тюбетейке, зелёный и жёлтый, шрифт Nunito.

## Установка на новый компьютер (Windows)

1. Node.js 22 LTS: https://nodejs.org (галочку "Add to PATH" оставить).
2. Python 3.12: https://python.org (галочку "Add python.exe to PATH" поставить).
3. В папке проекта:

```
npm install
pip install edge-tts mutagen
```

Отдельный ffmpeg не нужен: Remotion приносит свой (`npx remotion ffmpeg ...`).

## Озвучка, рендер, сжатие для сайта

```
python tools/make_voice.py lesson01
npx remotion render src/index.ts Lesson01 "out/Урок 01.mp4"
npx remotion ffmpeg -y -i "out/Урок 01.mp4" -vf scale=-2:720 -c:v libx264 -preset veryfast -crf 30 -c:a aac -b:a 64k -movflags +faststart out/lesson01.mp4
```

`make_voice.py` создаёт `public/voice/lessonNN/*.mp3` и `src/lessons/lessonNN.audio.json` с длительностями: сцены растягиваются под голос.
Посмотреть урок в браузере: `npm run dev` (Remotion Studio).

## Где что лежит

- `src/lessons/lessonNN.ts` - урок: сцены, реплики, слова, подсказки произношения.
- `src/lessons/lessonNN.voice.json` - текст озвучки по сценам: диктор (`narration`) и реплики/практика (`extra`).
- `src/components/Character.tsx` - персонажи: Айдос (мальчик, тюбетейка в `aidosHat.ts`), Том, Эмма, продавец Болат, мама Сауле.
- `src/components/Backgrounds.tsx` - фоны: улица, магазин, зелёная заставка.
- `src/scenes/` - типы сцен: intro, story, focus, pair, count, practice, recap, outro.
- `src/theme.ts` - цвета и шрифт.
- `tools/make_voice.py` - голоса: kk диктор, en Эмма/числа, en2 Айдос (детский голос), en3 продавец, en4 Том, en5 мама.
- `docs/` - сценарии уроков.

Казахский текст стоит проверить у носителя языка.
