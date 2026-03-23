import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { assetService } from '../services/api.js';

const AssetSchedule = () => {
  const { assetId } = useParams();
  const [asset, setAsset] = useState(null);
  const [schedule, setSchedule] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const [assetResponse, depreciationResponse] = await Promise.all([
          assetService.getById(assetId),
          assetService.getDepreciation(assetId),
        ]);

        setAsset(assetResponse.data);
        setSchedule(depreciationResponse.data || []);
      } catch (error) {
        console.error('Failed to load asset', error);
      } finally {
        setLoading(false);
      }
    };

    if (assetId) {
      loadData();
    }
  }, [assetId]);

  if (loading) {
    return <div className="p-6 text-gray-500">Loading...</div>;
  }

  if (!asset) {
    return (
      <div className="p-6">
        <p className="text-red-500 mb-4">Asset not found.</p>
        <Link to="/assets" className="text-indigo-600 hover:text-indigo-800 text-sm font-medium">
          Back to assets
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">
            {asset.name}
          </h1>
          <p className="text-sm text-gray-600">
            Asset #{asset.assetNumber} · Category: {asset.category}
          </p>
        </div>
        <Link to="/assets" className="text-indigo-600 hover:text-indigo-800 text-sm font-medium">
          ← Back to assets
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 border rounded-lg bg-white shadow-sm">
          <p className="text-sm text-gray-500">Purchase Cost</p>
          <p className="text-xl font-semibold text-gray-900">
            ${Number(asset.purchaseCost ?? 0).toFixed(2)}
          </p>
        </div>
        <div className="p-4 border rounded-lg bg-white shadow-sm">
          <p className="text-sm text-gray-500">Current Value</p>
          <p className="text-xl font-semibold text-gray-900">
            ${Number(asset.currentValue ?? 0).toFixed(2)}
          </p>
        </div>
        <div className="p-4 border rounded-lg bg-white shadow-sm">
          <p className="text-sm text-gray-500">Useful Life</p>
          <p className="text-xl font-semibold text-gray-900">
            {asset.usefulLifeYears} years
          </p>
        </div>
      </div>

      <div className="border rounded-lg shadow-sm overflow-hidden">
        <div className="px-4 py-3 bg-gray-50 border-b">
          <h2 className="text-lg font-medium text-gray-900">Depreciation Schedule</h2>
        </div>
        {schedule.length === 0 ? (
          <div className="p-4 text-sm text-gray-500">
            No depreciation entries generated yet.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Depreciation
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Accumulated
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Book Value
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {schedule.map((entry) => (
                  <tr key={entry.depreciationDate}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                      {entry.depreciationDate}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                      ${Number(entry.depreciationAmount ?? 0).toFixed(2)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                      ${Number(entry.accumulatedDepreciation ?? 0).toFixed(2)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                      ${Number(entry.currentBookValue ?? 0).toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AssetSchedule;

