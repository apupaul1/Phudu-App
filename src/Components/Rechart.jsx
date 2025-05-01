import React from 'react';
import PropTypes from 'prop-types';
import { BarChart, Bar, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, LabelList } from 'recharts';

const colors = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', 'red', 'pink', '#8884d8', '#82ca9d'];

const getPath = (x, y, width, height) => {
  return `M${x},${y + height}C${x + width / 3},${y + height} ${x + width / 2},${y + height / 3}
  ${x + width / 2}, ${y}
  C${x + width / 2},${y + height / 3} ${x + (2 * width) / 3},${y + height} ${x + width}, ${y + height}
  Z`;
};

const TriangleBar = (props) => {
  const { fill, x, y, width, height } = props;
  return <path d={getPath(x, y, width, height)} stroke="none" fill={fill} />;
};

const Rechart = ({ appointments }) => {
  const validAppointments = Array.isArray(appointments) ? appointments : [];

  const doctorMap = {};
  validAppointments.forEach((appointment) => {
    const feeString = appointment.consultation_fee;
    const fee = parseFloat(feeString.replace(' BDT', '').trim());
    if (appointment.name && !isNaN(fee)) {
      if (!doctorMap[appointment.name]) {
        doctorMap[appointment.name] = {
          name: appointment.name,
          consultation_fee: fee,
        };
      }
    }
  });

  const data = Object.values(doctorMap);

  if (data.length === 0) {
    return <div className="text-center text-gray-500 font-medium">No appointment data to display.</div>;
  }

  return (
    <div className="bg-[#FFFFFF] p-5 mb-20 flex justify-center rounded-2xl overflow-x-auto">
      <BarChart
        width={1200}
        height={400}
        data={data}
        margin={{ top: 20, right: 30, left: 20 }}
      >
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis
          dataKey="name"
          interval={0}
          angle={-30}
          textAnchor="end"
          tick={{ fontSize: 12 }}
          height={80}
        />
        <YAxis domain={[0, 2000]} 
        ticks={[0,400,800,1200,1600,2000]} />
        <Tooltip formatter={(value) => [`$${value}`, 'Consultation Fee']} />
        <Bar dataKey="consultation_fee" fill="#8884d8" shape={<TriangleBar />}>
          <LabelList dataKey="consultation_fee" position="top" formatter={(value) => `${value} TK`} />
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
          ))}
        </Bar>
      </BarChart>
    </div>
  );
};

Rechart.propTypes = {
  appointments: PropTypes.array,
};

Rechart.defaultProps = {
  appointments: [],
};

export default Rechart;