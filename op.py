import cv2
import numpy as np
im1 = cv2.imread('screenshot (3).png')
im2 = cv2.imread('samp.png')
add = cv2.addWeighted(im1,0.5,im2,0.4,0)
sub = cv2.subtract(im1,im2)
a = cv2.bitwise_and(im1,im2,mask = None)
o = cv2.bitwise_or(im1,im2,mask = None)
x = cv2.bitwise_xor(im1,im2,mask = None)
n = cv2.bitwise_not(im1,im2,mask = None)
cv2.imshow('sub image',sub)
cv2.imshow('added image',add)
cv2.imshow('And op',a)
cv2.imshow('Or op',o)
cv2.imshow('Xor op',x)
cv2.imshow('Not op',n)
if cv2.waitKey(0) & 0xff == 27:
    cv2.destroyAllWindows()
