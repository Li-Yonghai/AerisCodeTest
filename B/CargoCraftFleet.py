'''
B.CargoCraft Fleet
In the futuristic world of Aerion, the CargoCraft company operates a fleet of transport 
vehicles designed to carry supplies between colonies.
There are two types of crafts in the fleet:
• Type A crafts have 4 propulsion units,
• Type B crafts have 6 propulsion units.
You receive a report that the fleet's crafts together have n propulsion units in total. 
However, the report doesn't specify how many crafts of each type there are.
Your task is to determine how many crafts the fleet could possibly have — that is, the 
minimum and maximum number of crafts that can make up a total of n propulsion units.
If the total n cannot be made using only crafts of Type A and Type B, report that it’s
impossible.
Input
The first line contains an integer t (1 ≤ t ≤ 1000) — the number of test cases.
Each of the next t lines contains one integer n (1 ≤ n ≤ 10¹⁸) — the total number of 
propulsion units.
Output
For each test case, print one line containing two integers x and y — the minimum and 
maximum possible number of crafts in the fleet.
If no valid combination exists, print -1.
Limitation
Time limit per test: 1 second memory 
Limit per test: 256 megabytes
Example
Input                            Output
4
4                                1 1
7                                -1
24                               4 6
998244353998244352               166374058999707392 249561088499561088

Explanation
• In the first test case, n = 4, meaning there is exactly one Type A craft.
• In the second, n = 7 can't be made from 4s and 6s — hence impossible.
• In the third, n = 24, the fleet could be:
 4 Type B crafts (6*4=24),
 3 Type A + 2 Type B (3*4 + 2*6 = 24),
 or 6 Type A crafts (6*4=24).
Thus, the minimum = 4, maximum = 6.

'''

# Read and verify the number of test cases, t (1 ≤ t ≤ 1000)
while True:
    try:
        t = int(input())
    except ValueError:
        print("Please enter a valid integer!")
    else:
        if 1 <= t <= 1000:
            break
    print("Please enter an integer between 1 and 1000")

# Process each test case
for _ in range(t):
    # Read and verify n (1 ≤ n ≤ 10^18)
    while True:
        try:
            n = int(input())
        except ValueError:
                print("Please enter a valid integer!")
        else:
            if 1 <= n <= 10**18:
                break
        print("Please enter an integer between 1 and 10^18")

    # When n is odd, or less than 4
    if n % 2 != 0 or n < 4:
        print(-1)
    else:
        # Maximum number of ships: all using Type A (4 per ship)
        max_craft = n // 4
        
        # Minimum number of boats: All use Type B (6/boat), with the remainder supplemented by Type A
        min_craft = (n + 5) // 6  # round up
        
        print(min_craft, max_craft)