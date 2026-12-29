# Mixed barbell and dumbbell plans

**Intent:** people with both barbells and dumbbells get a proper gym programme from the six predefined plans.

**Goals**
- Barbell for the big lifts (squat, deadlift, bench, row, overhead press, shrug), dumbbells for smaller muscles, bodyweight for abs and pull-ups.
- Use the new barbell moves where they fit: front squat, close-grip bench, high pull, reverse curl, reverse-grip row.
- Barbell exercises are named "Barbell ..." and are selectable in the custom plan builder.
- Fix the wrong animations: "Lying French Press" and "Bench Bent-Over" in Ultimate Shred.

**Non-goals:** new plans, new screens, equipment filters, changes to custom plans already saved.

**Constraints**
- Plan ids, titles, days, day titles and rep schemes stay, so history and active plans keep working.
- Barbell weight is the total including a 20 kg bar, so never below 20 kg.
- The 8 `bw_*` files in `src/assets/barbell` duplicate existing ones and are not added.

**Approaches**
- Mix into the six plans (picked): one set of plans, but a barbell is now required, including for beginners.
- Separate barbell plans: keeps dumbbell-only training, but doubles the list.

**Left to the builder:** which slot each barbell move takes, loads above the bar, day calorie and volume figures.

**Known, not changed:** the barbell lying French press and dumbbell calf raise animations are cut off at one edge.

**Update:** Fat Burner (id 2) and Ultimate Shred (id 5) were later removed at the owner's request. The remaining ids are unchanged.
