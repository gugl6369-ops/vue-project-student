export interface Exercise {
  id: number;
  text: string;
  img?: string;
  code: string;
}

export interface WorkContent {
  exercises: Exercise[];  // Массив упражнений
}
