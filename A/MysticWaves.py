'''
A. Mystic Waves
In the land of Elaria, a young mage named Nia experiments with a magical energy value 
x.
She casts a spell that produces a sequence of n waves of energy — alternating between 
x and -x, starting with x.
For example, if n = 5, the sequence of energies will be: x, -x, x, -x, x
Nia wants to know the total magical energy after all n waves.
Input
The first line contains an integer t (1 ≤ t ≤ 100) — the number of test cases.
Each of the following t lines contains two integers x and n (1 ≤ x, n ≤ 10).
Output
For each test case, output a single integer — the total energy after all n waves.
Example
Input              Output
4
1 4                0
2 5                2
3 6                0
4 7                4

'''

# Read and verify the number of test cases, t (1 ≤ t ≤ 100)
while True:
    try:
        t = int(input())
    except ValueError:
        print("Please enter a valid integer!")
    else:
        if 1 <= t <= 100:
            break
    print("Please enter an integer between 1 and 100")

# Process each test case
for _ in range(t):
    # Read and verify x and n
    while True:
        try:
            x, n = map(int, input().split())
        except ValueError:
            print("Please enter a valid integer!")
        else:
            if 1 <= x <= 10 and 1 <= n <= 10:
                break
        print("x and n must be between 1 and 10")
    
    # calculate the total energy
    if n % 2 == 1:
        print(x)
    else:
        print(0)