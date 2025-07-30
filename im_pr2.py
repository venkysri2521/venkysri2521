import cv2
import numpy as np
import matplotlib.pyplot as plt
im = cv2.imread('screenshot (3).png')
img1 = cv2.cvtColor(im,cv2.COLOR_BGR2RGB)
img2 = cv2.cvtColor(im,cv2.COLOR_BGR2GRAY)
b,g,r = cv2.split(img1)
norm = cv2.NORM_MINMAX
b_n = cv2.normalize(b.astype("float"),None,0,1,norm)
g_n = cv2.normalize(g.astype("float"),None,0,1,norm)
r_n = cv2.normalize(r.astype("float"),None,0,1,norm)
normalize = cv2.merge((b_n,g_n,r_n))
print(normalize[:,:,0])
can = cv2.Canny(img1,100,700)
ker = np.ones((3,3),np.uint8)
dial = cv2.dilate(img2,ker,2)
er = cv2.erode(img2,ker,2)
op = cv2.morphologyEx(img2,cv2.MORPH_OPEN,ker)
cl = cv2.morphologyEx(img2,cv2.MORPH_CLOSE,ker)
images = [normalize,can,dial,er,op,cl]
titles = ["Normalized","Canny Edge Detection","Dilated","Erosion","Open","Close"]
fig,axs = plt.subplots(3,2,figsize = (7,7))
for ax,t,i in zip(axs.flatten(),titles,images):
    ax.imshow(i)
    ax.set_title(t)
for ax in axs.flatten():
    ax.set_xticks([])
    ax.set_yticks([])
plt.tight_layout()
plt.show()
