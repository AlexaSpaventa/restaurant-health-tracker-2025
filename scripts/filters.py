import pandas as pd

df = pd.read_csv("src/data/data.csv", low_memory=False)
#read in inital data 

df["inspect_dt"] = pd.to_datetime(df["inspect_dt"])
#convert date to universal structure for easy comparisons 
df = df.dropna(subset=["inspect_dt"])
#drop NaN 
df_2025 = df[df["inspect_dt"].dt.year == 2025]
#make a new data set in json with just 2025 
df_2025.to_json("src/data/data_2025.json", orient="records", indent=2)
#generate file 
