"use client"

import React from "react"
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts"
import type { ChatKitNode } from "@/lib/types"
import { CHART_COLORS } from "./types"

export function CKChart({ node, nodeKey }: { node: ChatKitNode; nodeKey: string | number }) {
  const data = node.data as Record<string, unknown>[] | undefined
  const series = node.series as { type: string; dataKey: string; label?: string; color?: string }[] | undefined
  const xAxis = node.xAxis as { dataKey: string } | undefined
  const height = (node.height as number) || 150

  if (!data || !Array.isArray(data)) return null

  const chartType = series?.[0]?.type || "line"

  return (
    <div key={nodeKey} style={{ width: "100%", height }}>
      <ResponsiveContainer width="100%" height="100%">
        {chartType === "bar" ? (
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e4e4e7" />
            <XAxis dataKey={xAxis?.dataKey} tick={{ fontSize: 11 }} />
            <YAxis tick={{ fontSize: 11 }} />
            <Tooltip />
            {(series || [{ dataKey: "value", color: CHART_COLORS[0] }]).map((s, i) => (
              <Bar key={s.dataKey} dataKey={s.dataKey} fill={s.color || CHART_COLORS[i % CHART_COLORS.length]} radius={[3, 3, 0, 0]} />
            ))}
          </BarChart>
        ) : chartType === "pie" ? (
          <PieChart>
            <Pie
              data={data}
              dataKey={series?.[0]?.dataKey || xAxis?.dataKey || "size"}
              nameKey={Object.keys(data[0] || {}).find(k => typeof (data[0] as Record<string, unknown>)[k] === "string") || "name"}
              cx="50%" cy="50%" outerRadius="80%"
              label={({ name, value }: { name?: string; value?: number }) => `${name ?? ""}: ${value ?? ""}`}
              labelLine={false}
              fontSize={11}
            >
              {data.map((_, i) => (
                <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        ) : (
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e4e4e7" />
            <XAxis dataKey={xAxis?.dataKey} tick={{ fontSize: 11 }} />
            <YAxis tick={{ fontSize: 11 }} />
            <Tooltip />
            {(series || [{ dataKey: "value", color: CHART_COLORS[0] }]).map((s, i) => (
              <Line
                key={s.dataKey}
                type="monotone"
                dataKey={s.dataKey}
                stroke={s.color || CHART_COLORS[i % CHART_COLORS.length]}
                strokeWidth={2}
                dot={false}
                name={"label" in s ? s.label : undefined}
              />
            ))}
          </LineChart>
        )}
      </ResponsiveContainer>
    </div>
  )
}
