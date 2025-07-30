import cv2
image = cv2.imread('screenshot (3).png')
h,w = image.shape[:2]
print("Height = {} ,width = {}".format(h,w))
(b,g,r) = image[400,350]
print("Red = {}, Green = {}, Blue = {}".format(r,g,b))
b1 = image[450,450,0]
print("Blue = {}".format(b1))
roi = image[300:450,200:450]
cv2.imshow("Region of Intrest",roi)
cv2.waitKey(0)
res = cv2.resize(image,(500,500))
cv2.imshow("Resized Image",res)
cv2.waitKey(0)
ratio = 800/w
dim = (800,int(h*ratio))
o_res = cv2.resize(image,dim)
cv2.imshow("Original Ratio",o_res)
cv2.waitKey()
c = image.copy()
rect = cv2.rectangle(c,(250,450),(600,800),(0,245,0),5)
cv2.imshow("Rect",rect)
cv2.waitKey(0)
text = cv2.putText(c,"Beautiful Island",(100,200),cv2.FONT_HERSHEY_SIMPLEX,2,(0,255,0),3)
cv2.imshow('Text Image',text)
cv2.waitKey(0)
cv2.imwrite('Samp.png',image)
print("Successfully saved....")
