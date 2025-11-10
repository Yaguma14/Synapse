import { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';

type Props = {
  title: string;
  value: string | number;
  icon?: ReactNode;
};

export function CardStats({ title, value, icon }: Props) {
  return (
    <motion.div whileHover={{ y: -2 }} transition={{ type: 'spring', stiffness: 300, damping: 20 }}>
      <Card>
        <CardContent className="flex items-center justify-between">
          <div>
            <div className="text-sm text-gray-500">{title}</div>
            <div className="text-2xl font-semibold text-ccbBlack">{value}</div>
          </div>
          {icon && <div className="text-brand">{icon}</div>}
        </CardContent>
      </Card>
    </motion.div>
  );
}


