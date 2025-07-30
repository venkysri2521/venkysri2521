import cv2
import numpy as np
import matplotlib.pyplot as plt
im = cv2.imread('screenshot (3).png')
img = cv2.cvtColor(im,cv2.COLOR_BGR2RGB)
s_f1 = 3.0
s_f2 = 1/3.0
w,h = img.shape[:2]
inc = cv2.resize(img,(int(w*s_f1),int(h*s_f1)),cv2.INTER_CUBIC)
dec = cv2.resize(img,(int(w*s_f2),int(h*s_f2)),cv2.INTER_AREA)
a = int(input("Enter The ANGLE :"))
s = int(input("Enter The SCALE :"))
rot = cv2.getRotationMatrix2D((img.shape[1]//2,img.shape[0]//2),a,s)
tr = cv2.warpAffine(img,rot,(w,h))
tx = int(input("Enter a Value for x-axis:"))
ty = int(input("Enter a Value for y-axis:"))
ar = np.array([[1,0,tx],[0,1,ty]],dtype = np.float32)
tran = cv2.warpAffine(img,ar,(w,h))
tx1 = float(input("Enter a Value for x-axis for Shearring:"))
ty1 = float(input("Enter a Value for y-axis for Shearring:"))
ar1 = np.array([[1,tx1,0],[0,1,ty1]],dtype = np.float32)
sh = cv2.warpAffine(img,ar1,(w,h))
titles = ["Original","Increased","Decreased","Rotated","Translate","Sheared"]
images = [img,inc,dec,tr,tran,sh]
fig,axs = plt.subplots(3,2,figsize = (7,7))
for ax,imgs,tt in zip(axs.flatten(),images,titles):
                 ax.imshow(imgs)
                 ax.set_title(tt)
for ax in axs.flatten():
                 ax.set_xticks([])
                 ax.set_yticks([])
plt.tight_layout()
plt.show()
