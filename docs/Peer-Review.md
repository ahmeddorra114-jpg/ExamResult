# Peer Review — Food Delivery (practice example)
We used the Food Delivery client description for this practice review. We have not reviewed another group’s actual design yet.

Risks: (1) different restaurant systems may fail or produce inconsistent orders; (2) lunch/iftar traffic may increase latency; (3) frequent menu and price changes may create stale data.

Trade-offs: (1) adapters improve integration flexibility but increase maintenance complexity; (2) caching improves response time but risks stale prices.

We suggest using separate adapters, setting clear performance targets and refreshing cached menus when prices change. Replace this practice example with findings from an actual group design before submission.
