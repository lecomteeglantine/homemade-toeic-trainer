#!/usr/bin/env python3
"""Build the fixed audio used by diagnostic v4.

Primary renderer: Microsoft Edge neural voices through edge-tts.
The generated MP3 files are committed to the repository so learners never
call an external TTS service: everyone hears the exact same files.
"""
from __future__ import annotations
import asyncio, subprocess, shutil
from pathlib import Path
import edge_tts

ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/"audio"
TMP=ROOT/".diag-audio-tmp"
OUT.mkdir(exist_ok=True)
shutil.rmtree(TMP,ignore_errors=True)
TMP.mkdir()

VOICES={
    "gb_f":"en-GB-SoniaNeural",
    "gb_m":"en-GB-RyanNeural",
    "us_m":"en-US-GuyNeural",
    "us_f":"en-US-JennyNeural",
    "au_f":"en-AU-NatashaNeural",
    "au_m":"en-AU-WilliamNeural",
    "ca_m":"en-CA-LiamNeural",
    "ca_f":"en-CA-ClaraNeural",
}

def run(*cmd):
    subprocess.run(cmd,check=True)

async def speak(text:str, voice_key:str, path:Path):
    voice=VOICES[voice_key]
    communicate=edge_tts.Communicate(text=text,voice=voice,rate="-4%",volume="+0%")
    await communicate.save(str(path))

async def single(filename:str,text:str,voice:str):
    await speak(text,voice,OUT/filename)

async def dialogue(filename:str, lines:list[tuple[str,str]]):
    parts=[]
    for i,(text,voice) in enumerate(lines):
        p=TMP/f"{Path(filename).stem}_{i}.mp3"
        await speak(text,voice,p)
        parts.append(p)
        if i<len(lines)-1:
            silence=TMP/f"{Path(filename).stem}_sil_{i}.mp3"
            run("ffmpeg","-y","-loglevel","error","-f","lavfi","-i",
                "anullsrc=r=24000:cl=mono","-t","0.38","-b:a","48k",str(silence))
            parts.append(silence)
    manifest=TMP/f"{Path(filename).stem}.txt"
    manifest.write_text("\n".join(f"file '{p.resolve()}'" for p in parts),encoding="utf-8")
    run("ffmpeg","-y","-loglevel","error","-f","concat","-safe","0","-i",str(manifest),
        "-ac","1","-ar","24000","-b:a","64k",str(OUT/filename))

SINGLES={
"diagnostic-audio-check.mp3":("Audio check. If you can hear this sentence clearly, your device is ready for the listening diagnostic.","gb_f"),
"diag-a-p1-01.mp3":("A. A reception desk is positioned near the entrance. ... B. The chairs are being stacked on top of each other. ... C. A delivery truck is being unloaded. ... D. Several people are eating at an outdoor table.","us_m"),
"diag-a-p1-02.mp3":("A. A conference room is being painted. ... B. Several workstations are arranged in an office. ... C. A customer is paying at a cash register. ... D. Some luggage has been placed on a platform.","gb_f"),
"diag-a-p2-01.mp3":("Where should I leave the signed contract? ... A. On Ms Chen's desk. ... B. Yes, I signed it yesterday. ... C. The contract is quite detailed.","gb_f"),
"diag-a-p2-02.mp3":("Has the maintenance team fixed the lift yet? ... A. On the third floor. ... B. Not yet, but they're working on it. ... C. Yes, the team is quite large.","au_f"),
"diag-a-p2-03.mp3":("Why was the meeting moved to Thursday? ... A. In the main conference room. ... B. At about half past two. ... C. Because two managers are travelling on Wednesday.","ca_m"),
"diag-a-p2-04.mp3":("Who will give the presentation to the clients? ... A. Maria said she would. ... B. It's in the presentation folder. ... C. The clients arrived yesterday.","us_m"),
"diag-a-talk1.mp3":("Attention passengers for flight B G two one eight to Dublin. Because of heavy fog, boarding will begin at Gate fourteen instead of Gate nine. Departure is now expected at six forty p.m., approximately thirty minutes later than scheduled. Passengers who have checked luggage do not need to take any action. Please listen for further announcements.","au_f"),
"diag-b-p1-01.mp3":("A. A front desk is located near the entrance. ... B. Several boxes are being loaded into a van. ... C. Customers are eating at outdoor tables. ... D. A wall is being repaired.","gb_f"),
"diag-b-p1-02.mp3":("A. Employees are standing in a queue. ... B. Computer workstations are arranged around the office. ... C. A conference table is being moved outdoors. ... D. Files are stacked on warehouse shelves.","us_m"),
"diag-b-p2-01.mp3":("When will the revised schedule be sent out? ... A. Probably after lunch. ... B. In the meeting room. ... C. Yes, it's a new schedule.","ca_m"),
"diag-b-p2-02.mp3":("Could you reserve a table for six? ... A. The restaurant is across the street. ... B. Sure. What time should I book it for? ... C. Six people attended.","au_f"),
"diag-b-p2-03.mp3":("Why hasn't the courier arrived yet? ... A. At the loading bay. ... B. It was sent yesterday. ... C. The motorway is closed after an accident.","gb_f"),
"diag-b-p2-04.mp3":("Who approved the travel expenses? ... A. Ms Patel did. ... B. By Friday afternoon. ... C. The receipts are in this folder.","us_m"),
"diag-b-talk1.mp3":("This is a message for staff working at the Carlton Street office. On Friday, the main entrance will be closed from eight a.m. until noon for an electrical safety inspection. Please use the rear entrance on King Lane and show your staff card to security. Deliveries scheduled before noon should be redirected to the loading bay on Mercer Road. The main entrance is expected to reopen at twelve thirty p.m.","gb_f"),
"diag-c-p1-01.mp3":("A. A reception counter has been set up by the doorway. ... B. A mechanic is repairing a vehicle. ... C. Several diners are ordering food. ... D. Shelves are being filled with boxes.","au_f"),
"diag-c-p1-02.mp3":("A. Some desks are arranged in a shared workspace. ... B. A cashier is handing change to a customer. ... C. Workers are unloading a truck. ... D. A row of suitcases is beside a train.","ca_m"),
"diag-c-p2-01.mp3":("Where did you put the visitor badges? ... A. On the shelf beside the printer. ... B. About twenty visitors. ... C. Yes, I printed the list.","us_m"),
"diag-c-p2-02.mp3":("Have you finished the sales report? ... A. Sales rose last month. ... B. Not yet. I still need the regional figures. ... C. On the second floor.","gb_f"),
"diag-c-p2-03.mp3":("Why are we using the smaller conference room? ... A. At three o'clock. ... B. Because the main room is being renovated. ... C. The conference lasts two days.","ca_m"),
"diag-c-p2-04.mp3":("Who can show me how to use this scanner? ... A. It scans both sides. ... B. Daniel from I T can help you. ... C. Next to the photocopier.","au_f"),
"diag-c-talk1.mp3":("Attention passengers for the eleven fifteen service to Bristol. Due to maintenance work, this train will depart from Platform eight instead of Platform four. The departure time has not changed. Please allow extra time to reach the new platform, especially if you are travelling with luggage. We apologise for the inconvenience.","ca_m"),
}

DIALOGUES={
"diag-a-conv1.mp3":[
("Hi, Priya. The supplier says the new monitors won't arrive until Friday. We were expecting them tomorrow.","us_m"),
("That's a problem. The training session is Thursday morning, and we need twelve screens.","gb_f"),
("I can move the session to Friday afternoon. The training room is free after two.","us_m"),
("Good. Please email the participants before lunch, and I'll update the room booking.","gb_f")],
"diag-b-conv1.mp3":[
("Maya, the display panels for our trade fair stand are still at the warehouse. The courier says they won't arrive until tomorrow afternoon.","us_m"),
("That's too late. The exhibition opens at nine tomorrow morning.","gb_f"),
("I can collect them myself this evening. The warehouse closes at seven.","us_m"),
("Please do. I'll call the exhibition centre and tell them our setup may start later than planned.","gb_f")],
"diag-c-conv1.mp3":[
("Hello, this is Nina from Eastwood Events. Our lunch delivery arrived, but the four vegetarian meals are missing.","gb_f"),
("I'm sorry about that. I can send them with a driver right away.","au_m"),
("Thank you. Lunch starts in forty minutes, so we need them as soon as possible.","gb_f"),
("Understood. I'll call the driver now and text you the estimated arrival time.","au_m")],
}

async def main():
    await asyncio.gather(*(single(name,text,voice) for name,(text,voice) in SINGLES.items()))
    for name,lines in DIALOGUES.items():
        await dialogue(name,lines)
    shutil.rmtree(TMP,ignore_errors=True)
    expected=set(SINGLES)|set(DIALOGUES)
    missing=[x for x in sorted(expected) if not (OUT/x).exists()]
    if missing:
        raise SystemExit(f"Missing generated files: {missing}")
    print(f"Generated {len(expected)} fixed diagnostic MP3 files in {OUT}")

if __name__=="__main__":
    asyncio.run(main())
