from collections import defaultdict


def allocate_fleet(buses, demand_records):

    demand = defaultdict(int)

    for record in demand_records:

        route = record.get(
            "route__route_number"
        )

        if route:

            demand[route] = max(
                demand[route],
                int(record.get("passenger_count", 0))
            )

    available_buses = sorted(
        buses,
        key=lambda bus: bus["occupancy"]
    )

    allocations = []

    for bus in available_buses:

        if not demand:
            break

        route = max(
            demand,
            key=demand.get
        )

        if demand[route] <= 0:
            break

        allocations.append({

            "bus_number": bus["bus_number"],

            "recommended_route": route,

            "estimated_demand": demand[route],

            "capacity": bus["capacity"]

        })

        demand[route] = max(
            0,
            demand[route] - bus["capacity"]
        )

    return allocations
    