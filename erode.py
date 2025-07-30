import cv2
import numpy as np
im = cv2.imread('screenshot (3).png')
kernel = np.ones((5,5),np.uint8)
er = cv2.erode(im,kernel)
er1 = cv2.erode(im,kernel,cv2.BORDER_REFLECT)
cv2.imshow("errosion",er)
cv2.imshow("errosion1",er)
cv2.waitKey(0)
