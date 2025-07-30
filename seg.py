import cv2
import numpy as np
v = cv2.VideoCapture(0)
while(1):
    _,fr = v.read()
    hsv = cv2.cvtColor(fr,cv2.COLOR_BGR2HSV)
    b_l = np.array([60,35,140])
    b_u = np.array([180,255,255])
    ms = cv2.inRange(hsv,b_l,b_u)
    res = cv2.bitwise_and(fr,fr,ms)
    cv2.imshow("Frame",fr)
    cv2.imshow("Mask",ms)
    cv2.imshow("Result",res)
    cv2.waitKey(0)
cv2.destroyAllWindows()
v.release()
