import math,wave,array
sr=32000
music=array.array('f',[0])*(30*sr)
def play(sec,hz,length,amp,decay=3.6):
 for i in range(min(int(sr*length),len(music)-round(sec*sr))):
  t=i/sr
  env=min(1,t/.012)*math.exp(-decay*t/length)*min(1,(length-t)/.06)
  a=2*math.pi*hz*t
  music[round(sec*sr)+i]+=amp*env*(math.sin(a)+.19*math.sin(2*a)+.055*math.sin(3*a))
def tone(m):return 440*2**((m-69)/12)
chords=[[60,64,67,71],[57,60,64,67],[53,57,60,64],[55,59,62,67]]
for n in range(15):
 base=n*1.92
 chord=chords[n%4] if n<14 else chords[0]
 play(base,tone(chord[0]-12),1.5,.115,3)
 for i,k in enumerate([0,2,1,3]):play(base+i*.48,tone(chord[k]),.85,.088)
 if n%2==0:
  for i,k in enumerate([2,1,3]):play(base+i*.48,tone(chord[k]+12),.6,.062)
for t,p in [(1,84),(1.12,91),(7,79),(10.7,72),(10.82,76),(10.94,79),(11.06,84),(23,79),(25,84),(25.17,91),(28.9,72),(29.1,76),(29.25,79)]:play(t,tone(p),.74,.095)
out=array.array('h',(round(32767*max(-.96,min(.96,x*1.65))*min(1,(30-i/sr)/.45)) for i,x in enumerate(music)))
with wave.open('music.wav','wb') as w:w.setparams((1,2,sr,0,'NONE',''));w.writeframes(out.tobytes())
