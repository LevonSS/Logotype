export interface PostData {
  autor: string;
  date: string;
  img: string;
  img_2x: string;
  tags: string;
  text: string;
  title: string;
  views: string;
}

export interface SubMenuItem {
  title: string;
}

export interface MenuItem {
  title: string;
  id: string;
  subMenu?: SubMenuItem[];
}
