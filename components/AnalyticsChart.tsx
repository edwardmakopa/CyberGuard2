"use client";

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export default function AnalyticsChart({ data }: { data: { type: string; average: number; count: number }[] }) { return <ResponsiveContainer width="100%" height="100%"><BarChart data={data} margin={{ top:10, right:10, left:-20, bottom:0 }}><CartesianGrid strokeDasharray="3 3" stroke="#dce3d8" /><XAxis dataKey="type" tick={{ fill:"#69736b", fontSize:11 }} /><YAxis domain={[0,100]} tick={{ fill:"#69736b", fontSize:11 }} /><Tooltip contentStyle={{ borderRadius:8, border:"1px solid #dce3d8" }} /><Bar dataKey="average" fill="#b7e36d" radius={[6,6,0,0]} /></BarChart></ResponsiveContainer>; }
