import cv2
import matplotlib.pyplot as plt
im = cv2.imread('screenshot (3).png')
half = cv2.resize(im,(0,0),fx = 0.1,fy = 0.1)
st = cv2.resize(im,(1050,1610))
l = cv2.resize(im,(450,550),interpolation = cv2.INTER_LINEAR)
h,w = im.shape[:2]
r = 800/w
dim = (800,int(h*r))
o = cv2.resize(im,dim)
br = cv2.copyMakeBorder(im,10,10,10,10,cv2.BORDER_CONSTANT)
b_ref = cv2.copyMakeBorder(im,100,100,50,50,cv2.BORDER_REFLECT)
titles = ["Half","stretched","Long","Border Image","Border Reflect","Original"]
image = [half,st,l,br,b_ref,o]
c = 6
a = []
for i in range(c):
    plt.subplot(3,2,i+1)
    plt.title(titles[i])
    a.append(cv2.cvtColor(image[i],cv2.COLOR_BGR2RGB))
    plt.imshow(a[i])
plt.tight_layout()
plt.show()

