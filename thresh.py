import cv2
import numpy as np
img = cv2.imread('screenshot (3).png',0)
t1 = cv2.adaptiveThreshold(img,255,cv2.ADAPTIVE_THRESH_MEAN_C,cv2.THRESH_BINARY,199,5)
t2 = cv2.adaptiveThreshold(img,255,cv2.ADAPTIVE_THRESH_GAUSSIAN_C,cv2.THRESH_BINARY,199,5)
ret,th1 = cv2.threshold(img,120,250,cv2.THRESH_BINARY)
ret,th_otsu = cv2.threshold(img,120,250,cv2.THRESH_BINARY+cv2.THRESH_OTSU)
ret,th2 = cv2.threshold(img,100,250,cv2.THRESH_BINARY_INV)
ret,th3 = cv2.threshold(img,100,250,cv2.THRESH_TRUNC)
ret,th4 = cv2.threshold(img,100,250,cv2.THRESH_TOZERO)
ret,th5 = cv2.threshold(img,100,250,cv2.THRESH_TOZERO_INV)
cv2.imshow("Binary",th1)
cv2.imshow("Binary_inv",th2)
cv2.imshow("Truncate",th3)
cv2.imshow("TO zero",th4)
cv2.imshow("To zero INV",th5)
cv2.imshow("Adaptive Mean",t1)
cv2.imshow("Adaptive Guassian",t2)
cv2.imshow("Threash_otsu",th_otsu)
if cv2.waitKey(0) & 0xff == 27:
    cv2.destroyAllWindows()


