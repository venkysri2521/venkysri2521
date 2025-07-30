import cv2
import numpy as np
import matplotlib.pyplot as plt
img = cv2.imread('screenshot(3).png')
imgs = cv2.cvtColor(img,cv2.COLOR_BGR2RGB)
hist = cv2.calcHist(imgs,[0],None,[256],[0,256])
eq = cv2.equalizeHist(imgs)
res = np.hstack((imgs,eq))
fig,axs = plt.subplots(1,3,figsize=(7,7))
images = [hist,res]
title = ["Hist","Equalize"]
for ax,i,t in zip(axs.flatten(),images,title):
    ax.imshow(i)
    ax.set_title(t)
for ax in axs.flatten():
    ax.set_xticks([])
    ax.set_yticks([])
plt.tight_layout()
plt.show()
