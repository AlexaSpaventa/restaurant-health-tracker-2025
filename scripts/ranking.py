import pandas as pd

df = pd.read_json("src/data/data_2025.json")
#read in filtered data 
df = df[~df["facility_name"].str.contains("test", case=False, na=False)]
#was getting TEST and test client results needed those removed 

for col in ["low", "medium", "high"]:
    df[col] = df[col].astype(str).str.upper().eq("T")
#standarizes data in low, medium, and high columns 
#next step will be to create counts for them per facility 

def count_V(series):
    return (series == "V").sum()

df_severity = (
    df.groupby("facility_name", as_index=False)
      .agg(
          facility_id=("id", "first"),    
          total_violations=("rating", count_V),
          low_count=("low", sum),
          medium_count=("medium", sum),
          high_count=("high", sum)
      )
)
#creates the inital new dataset df_severity that is groupby (indexed by) facility_name and some field are also created by getting a sum for low, 
#medium and high counts as well as using a helper function to calculate the total number of violations 

df_severity["severity_score"] = (df_severity["medium_count"] * 2 + df_severity["high_count"] * 3 + df_severity["low_count"])
#calc for the severity score: This is a programmer (me) created metric it just weights the severity of the violation 

df_severity = df_severity.sort_values(["severity_score","total_violations"], ascending=False)

sev_by_facility = (
    df_severity
      .set_index("facility_id")[["facility_name","total_violations","low_count","medium_count","high_count","severity_score",]].to_dict("index")
)
#creates a dictionary combining all the metric we created and linking it to one specific facility 

df_severity.to_json("src/data/severity_by_facility.json", orient="records", indent=2)
