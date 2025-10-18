import { UnderlineDatePicker } from './style';
import dayjs from 'dayjs';

export const DateComponent = ({ value, onChange }) => {
  return (
    <UnderlineDatePicker
      value={value}
      onChange={onChange}
      format="DD/MM/YYYY"
      style={{ width: '100%' }}
      placeholder="Sélectionnez la date de naissance"
      disabledDate={(current) => current && current > dayjs().endOf('day')} // bloqueia datas futuras
    />
  );
};
