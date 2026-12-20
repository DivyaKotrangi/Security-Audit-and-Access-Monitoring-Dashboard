
import streamlit as st
import pandas as pd
import plotly.express as px

# Page configuration
st.set_page_config(
    page_title="Security Audit Dashboard",
    page_icon="🔐",
    layout="wide"
)

# Dashboard title
st.title("🔐 Security Audit & Access Monitoring Dashboard")
st.write("Monitor user activities and security events in one place.")

# Sample activity data
data = {
    "User": [
        "Admin", "John", "Divya",
        "Rahul", "John", "Admin",
        "Divya", "Rahul"
    ],
    "Action": [
        "Login", "Login", "File Access",
        "Failed Login", "Logout", "Failed Login",
        "File Download", "Login"
    ],
    "Status": [
        "Success", "Success", "Success",
        "Failed", "Success", "Failed",
        "Success", "Success"
    ],
    "Time": [
        "09:00", "09:15", "09:30",
        "09:45", "10:00", "10:15",
        "10:30", "10:45"
    ]
}

df = pd.DataFrame(data)

# Sidebar filters
st.sidebar.header("Filter Activities")

selected_user = st.sidebar.selectbox(
    "Select User",
    ["All"] + list(df["User"].unique())
)

selected_status = st.sidebar.selectbox(
    "Select Status",
    ["All", "Success", "Failed"]
)

filtered_df = df.copy()

if selected_user != "All":
    filtered_df = filtered_df[
        filtered_df["User"] == selected_user
    ]

if selected_status != "All":
    filtered_df = filtered_df[
        filtered_df["Status"] == selected_status
    ]

# Dashboard metrics
st.subheader("Security Overview")

col1, col2, col3 = st.columns(3)

col1.metric("Total Activities", len(filtered_df))

col2.metric(
    "Successful Activities",
    len(filtered_df[filtered_df["Status"] == "Success"])
)

col3.metric(
    "Failed Activities",
    len(filtered_df[filtered_df["Status"] == "Failed"])
)

# Activity table
st.subheader("User Activity Logs")

st.dataframe(
    filtered_df,
    use_container_width=True,
    hide_index=True
)

# Activity status chart
st.subheader("Security Activity Overview")

if not filtered_df.empty:

    status_chart = px.pie(
        filtered_df,
        names="Status",
        title="Successful vs Failed Activities",
        hole=0.4
    )

    st.plotly_chart(
        status_chart,
        use_container_width=True
    )

    # User activity chart
    st.subheader("Activity by User")

    user_chart = px.bar(
        filtered_df,
        x="User",
        color="Status",
        title="User Security Activities",
        barmode="group"
    )

    st.plotly_chart(
        user_chart,
        use_container_width=True
    )

else:
    st.warning("No activities found for the selected filters.")

# Security alerts
st.subheader("Security Alerts")

failed_attempts = df[df["Status"] == "Failed"]

if not failed_attempts.empty:
    st.warning(
        f"⚠️ {len(failed_attempts)} failed login attempts detected!"
    )
else:
    st.success("No failed login attempts detected.")

# Footer
st.divider()
st.caption("Security Audit & Access Monitoring Dashboard | Project Prototype")
