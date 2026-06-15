import { NextRequest } from "next/server";
import { withAdminAuth, ok } from "@/lib/api-helpers";
import { Analytics } from "@/lib/db/models";

export async function GET(request: NextRequest) {
  return withAdminAuth(request, async () => {
    // 1. Total Visits
    const totalVisits = await Analytics.countDocuments();

    // 2. Unique Visitors (by distinct ipHash)
    const uniqueVisitorsData = await Analytics.aggregate([
      { $group: { _id: "$ipHash" } },
      { $count: "count" }
    ]);
    const uniqueVisitors = uniqueVisitorsData.length > 0 ? uniqueVisitorsData[0].count : 0;

    // 3. Top Countries
    const topCountries = await Analytics.aggregate([
      { $group: { _id: "$country", count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 5 }
    ]);

    // 4. Visits over the last 7 days
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    
    const visitsByDay = await Analytics.aggregate([
      { $match: { visitedAt: { $gte: sevenDaysAgo } } },
      {
        $group: {
          _id: { $dateToString: { format: "%Y-%m-%d", date: "$visitedAt" } },
          count: { $sum: 1 }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    // 5. Recent Visits (last 10)
    const recentVisits = await Analytics.find()
      .sort({ visitedAt: -1 })
      .limit(10)
      .select("-ipHash"); // Hide ipHash from response for privacy safety even in admin

    return ok({
      totalVisits,
      uniqueVisitors,
      topCountries: topCountries.map(c => ({ country: c._id, count: c.count })),
      visitsByDay: visitsByDay.map(v => ({ date: v._id, count: v.count })),
      recentVisits
    });
  });
}
