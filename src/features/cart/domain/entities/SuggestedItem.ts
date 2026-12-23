export interface SuggestedItem {
  id: string;
  name: string;
  iconUrl: string;
  fromList: string;
  category: string;
}

export interface SavedList {
  id: string;
  name: string;
  familyId: string;
  itemIds: string[];
}
