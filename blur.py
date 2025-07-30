import cv2
import numpy as np
im = cv2.imread('screenshot (3).png')
g_b = cv2.GaussianBlur(im,(7,7),0)
cv2.imshow("Gaussian Blur",g_b)
cv2.waitKey(0)
g_b = cv2.medianBlur(im,5)
cv2.imshow("Median Blur",g_b)
cv2.waitKey(0)
g_b = cv2.bilateralFilter(im,9,75,75)
cv2.imshow("Bilateral Filter",g_b)
cv2.waitKey(0)

