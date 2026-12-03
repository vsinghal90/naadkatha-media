# DepthFlow render: python df_render.py img depth move out.mp4 [fx=0/1]
import sys, math
from attrs import define
from depthflow.scene import DepthScene
img,dep,move,out=sys.argv[1:5]; fx=len(sys.argv)>5 and sys.argv[5]=='1'
@define
class S(DepthScene):
    def update(self):
        u=min(1,max(0,self.time/self.runtime)); e=.5-.5*math.cos(math.pi*u)
        st=self.state; st.steady=.0; st.isometric=.3
        if move=='push':
            st.height=.10+.25*e; st.zoom=1-.12*e; st.offset=(-.15+.3*e,.05)
        else: # pull
            st.height=.35-.25*e; st.zoom=.86+.14*e; st.offset=(.12-.24*e,-.05)
        if fx:
            st.vignette.intensity=.25; st.blur.intensity=1.0; st.blur.start=.55; st.blur.end=.0
s=S(backend="headless"); s.input(image=img,depth=dep)
s.main(output=out,time=5,fps=30,width=720,height=1280,ssaa=1.5)
