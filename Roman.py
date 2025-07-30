s = input("Enter a Roman no:")
print(s)
sum = 0
d = {'I':1,'V':5,'X':10,'C':50,'M':100}
if len(s)<=2:
    if d[s[0]]>d[s[1]]:  
           sum += d[s[0]]+d[s[1]]
    elif d[s[0]]<d[s[1]]:
            sum += d[s[0]] - d[s[1]]
for i in range(len(s)-1):
    for j in range(i+1,len(s)):
        if d[s[i]]>d[s[j]]:  
           sum += d[s[i]]+d[s[j]]
        elif d[s[i]]<d[s[j]]:
            sum += d[s[i]] - d[s[j]]
        else:
            sum += d[s[i]]
print(abs(sum))
