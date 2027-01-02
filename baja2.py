import subprocess as S,soundfile as sf,numpy as np
I="""a1_es 0ec2c83ec6664800b3eec414b336a9d3
a2_en ddf0752f6b5b4035ab1f4e25ecc4e55f
a2_de cfd79349f0aa45c483dd022bf3c47033
a2_fr 211198ce785e4d6da2edbb154e5b2f1f
a2_it ca48d0357d484afbaf82ff7d3effac7b
a2_pl b23ac3641ea5486a948988fc3885d80c
a3_en 3e3a0bd7073e4071a71ce33f8e6bd9f8
a3_hi d427ae3881b6452eaf931f6e0d6c3e6f
a3_id 0415c6acbd2b4fb09d368372f151f219
a3_es 581c3a5396d24f509c0f0e7831be2e1b
a3_pt decbd8fceb5a49ad981bac6b762d1965
a3_de 24f73783975b4bd3a794ac66f943e049
a3_fr e2659e67416e4d33891dc9cf471caba1
a3_it a08fb993514e4fbb9a8462966c6de61c
a3_pl 426e5e55a2cc43d18d4d05d530b6b518
a3_nl 6f8d859ee71442558cc0f61e47182950
a3_tr c5e08968ed1846cca32b63c237518a3a
a3_ja 194c14db442b4f7c8b5397e0e5872ef9
a3_ko e2a18eba82e04b4fa7afce762633b788
a3_ar f53878cb9e184d67a49f3aaf502d4b9b
a3_ru 486127e3e2894e01898386f626c46cb1
a3_th 3609a9ba5fbb4a3ab5c14168043fe1b1
a3_vi 72c45a3efd1d4bda9bbae67b71bb58f6
a3_tl a4bb5e3f7c4d4fc59cc542979425a1fb
a3_ur 5e699e677d364a4d80d8e330c85971ea
mxar_es c8d25e9412ef418bb2852dadb19a0565
cove_es 49ed345441574946bfb7b2ac177623cf
clpe_es 7b19e24b567c4df9a824a7aef1f157b7
arbr_es 2551fcfebfbc4e86bb77d1e0ab9c28c3
boec_es fd07a826e0aa49c2b75c21cd4400eb6d
gtsv_es 8e19f5ede12e4c6d930cecaed4ecfb27
inus_en 63656fa8644c4c068d18c9af499d814b
inus_hi 1db2ca56c27d4dd5bde5a171d944af69
idin_en 9ba633f5da8c4a78b6a6dd9dcbdf1d92
idin_hi 1386829b4dbe4fa3aebb138ce76083d8
idin_id 0354b8e489ed4b9eab87e3289f4827aa
defr_en e9589f3a0aee4ca989a4797f16b8be05
defr_de c70824743c8c4e6a9ed5ffb32b117600
defr_fr 67d430e9263849dd893c4ec97eccf2ae
plit_en c4966309e6ea4089b1c731d79c260c2b
plit_it c6ec6918f08646c8a9e0c9ffbed85706
plit_pl 452108d7c02d4b07b64bc00156bd3744
itde_en 8d9081b94f084f06a2f7c79b320d584b
itde_it da89e21a0fbf4b99a6098f1ec0ae5b33
itde_de ab2db11b308a4e3fad0c873e87567af6""".split('\n')
P=[(l.split()[0],S.Popen(['curl','-sf','-o','/dev/shm/shv/'+l.split()[0]+'.mp3',f'https://platform.r2.fish.audio/tasks/2027-01-02/{l.split()[1]}.mp3'])) for l in I]
for k,p in P:
    if p.wait():print('FALLO',k);continue
    S.run(['ffmpeg','-v','error','-y','-i',f'/dev/shm/shv/{k}.mp3','-ac','1','-ar','48000',f'voz/n/{k}.wav']);y,_=sf.read(f'voz/n/{k}.wav');h=480
    e=np.sqrt((y[:len(y)//h*h].reshape(-1,h)**2).mean(1));a=np.where(e>.012)[0]
    # islas de voz separadas por >=.12 s
    g=np.split(a,np.where(np.diff(a)>12)[0]+1);print(k,round(len(y)/48000,2),' '.join(f'{x[0]/100:.2f}-{(x[-1]+1)/100:.2f}' for x in g))
