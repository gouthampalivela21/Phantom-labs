// The development server refreshes this index when photos are added or removed.
import files from "virtual:collection-photos";

export default Object.fromEntries(
  Object.entries(files).map(([folder, names]) => [
    folder,
    Object.fromEntries(names.map(name => [name, folder + "/" + name])),
  ])
);
