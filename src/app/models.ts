export interface Gracz {
  id: number;
  nick: string;
  x: number;
  y: number;
  kierunek: 'up' | 'down' | 'left' | 'right';
  wynik: number;
  online: boolean;
}

export interface Pokoj {
  id: string;
  nazwa: string;
  status: 'waiting' | 'running' | 'finished';
  maxGraczy: number;
  createdAt: Date;
  playersCount: number;
  gracze: Gracz[];
}
